
import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { BottomNav } from './components/BottomNav';
import { ShirtCard } from './components/ShirtCard';
import { AddShirtView } from './components/AddShirtView';
import { LoginModal } from './components/LoginModal';
import { SettingsModal } from './components/SettingsModal';
import { NavTab, Shirt, MediaItem } from './types';
import { supabase } from './supabaseClient';

type PendingAction = { type: 'add' } | { type: 'delete', id: string } | null;

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<NavTab>('collection');
  const [isAddingShirt, setIsAddingShirt] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  
  const [shirts, setShirts] = useState<Shirt[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  
  const [searchQuery, setSearchQuery] = useState('');
  
  // Authentication State
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [pendingAction, setPendingAction] = useState<PendingAction>(null);

  // 1. Fetch Shirts from Supabase on Mount & Subscribe to Changes
  useEffect(() => {
    fetchShirts();

    // Subscribe to realtime changes so other devices see updates instantly
    const channel = supabase
      .channel('public:shirts')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'shirts' }, () => {
        fetchShirts();
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const fetchShirts = async () => {
    try {
      setIsLoading(true);
      const { data, error } = await supabase
        .from('shirts')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        throw error;
      }

      if (data) {
        // Map Supabase snake_case to our camelCase types
        const mappedShirts: Shirt[] = data.map((item: any) => ({
          id: item.id,
          name: item.name,
          category: item.category,
          year: item.year,
          description: item.description,
          media: Array.isArray(item.media) ? item.media : [], 
          isImported: item.is_imported 
        }));
        setShirts(mappedShirts);
      } else {
        setShirts([]);
      }
    } catch (error: any) {
      console.error("Erro ao buscar camisas:", error.message || JSON.stringify(error));
      // Removed fallback to initialShirts to prevent confusion. 
      // If connected to Supabase, we should show what's in Supabase (or empty).
    } finally {
      setIsLoading(false);
    }
  };

  // Authentication Handlers
  const handleAuthRequiredAction = (action: PendingAction) => {
    if (isAuthenticated) {
      executeAction(action);
    } else {
      setPendingAction(action);
      setShowLoginModal(true);
    }
  };

  const executeAction = (action: PendingAction) => {
    if (!action) return;
    
    if (action.type === 'add') {
      setIsAddingShirt(true);
    } else if (action.type === 'delete') {
      deleteShirt(action.id);
    }
    setPendingAction(null);
  };

  const handleLogin = (success: boolean) => {
    if (success) {
      setIsAuthenticated(true);
      setShowLoginModal(false);
      executeAction(pendingAction);
    }
  };

  // Helper to convert Base64 Data URL to Blob for Upload
  const dataURLtoBlob = async (dataUrl: string): Promise<Blob> => {
    const res = await fetch(dataUrl);
    return await res.blob();
  };

  // CRUD Handlers
  const handleSaveShirt = async (newShirtData: Shirt) => {
    try {
      setIsLoading(true);
      
      // 1. Upload Media to Supabase Storage
      const uploadedMedia: MediaItem[] = await Promise.all(
        newShirtData.media.map(async (mediaItem, index) => {
          // Check if it's a new local file (starts with data:)
          if (mediaItem.url.startsWith('data:')) {
            const blob = await dataURLtoBlob(mediaItem.url);
            // Unique filename: shirtID_timestamp_index.ext
            const ext = mediaItem.type === 'video' ? 'mp4' : 'jpg';
            const fileName = `${newShirtData.id}_${Date.now()}_${index}.${ext}`;
            const filePath = `${fileName}`;

            const { error: uploadError } = await supabase.storage
              .from('media')
              .upload(filePath, blob, {
                contentType: mediaItem.type === 'video' ? 'video/mp4' : 'image/jpeg',
                upsert: true
              });

            if (uploadError) throw uploadError;

            // Get Public URL
            const { data: { publicUrl } } = supabase.storage
              .from('media')
              .getPublicUrl(filePath);

            return { ...mediaItem, url: publicUrl };
          }
          return mediaItem; // Return as is if it's already a remote URL
        })
      );

      // 2. Prepare Data for DB
      const shirtToSave = {
        id: newShirtData.id,
        name: newShirtData.name,
        category: newShirtData.category,
        year: newShirtData.year,
        description: newShirtData.description,
        media: uploadedMedia,
        is_imported: activeTab === 'imported' // Save to DB using snake_case column
      };

      // 3. Insert into DB
      const { error } = await supabase
        .from('shirts')
        .insert([shirtToSave]);

      if (error) throw error;

      // 4. Update Local State (optimistic or wait for fetch)
      // We will refetch to ensure sync with DB generated fields if any
      fetchShirts();
      setIsAddingShirt(false);

    } catch (error: any) {
      console.error("Erro ao salvar camisa:", error.message || error);
      alert("Erro ao salvar na nuvem: " + (error.message || "Verifique se a tabela 'shirts' e o bucket 'media' existem no Supabase."));
    } finally {
      setIsLoading(false);
    }
  };

  const deleteShirt = async (id: string) => {
    try {
      // Optimistic update for UI responsiveness
      const previousShirts = [...shirts];
      setShirts(prevShirts => prevShirts.filter(shirt => shirt.id !== id));

      const { error } = await supabase
        .from('shirts')
        .delete()
        .eq('id', id);

      if (error) {
        // Rollback if failed
        setShirts(previousShirts);
        throw error;
      }
      
    } catch (error: any) {
      console.error("Erro ao excluir:", error.message || error);
      alert("Erro ao excluir do banco de dados.");
    }
  };

  const handleDeleteRequest = (id: string) => {
    handleAuthRequiredAction({ type: 'delete', id });
  };

  const handleAddRequest = () => {
    handleAuthRequiredAction({ type: 'add' });
  };
  
  const handleImportData = () => {
    alert("O modo Nuvem está ativo. A sincronização é automática.");
  };

  // Render Views
  if (isAddingShirt) {
    return (
      <AddShirtView 
        onClose={() => setIsAddingShirt(false)} 
        onSave={handleSaveShirt}
      />
    );
  }

  // Filter shirts based on the active tab and search query
  const filteredShirts = shirts.filter(shirt => {
    // 1. Tab check
    let matchesTab = false;
    if (activeTab === 'collection') matchesTab = !shirt.isImported;
    if (activeTab === 'imported') matchesTab = !!shirt.isImported;

    // 2. Search check
    const query = searchQuery.trim().toLowerCase();
    const matchesSearch = !query ||
      shirt.name.toLowerCase().includes(query) ||
      (shirt.category && shirt.category.toLowerCase().includes(query)) ||
      (shirt.year && shirt.year.includes(query));

    return matchesTab && matchesSearch;
  });

  return (
    <div className="relative flex min-h-screen w-full flex-col">
      <Header 
        onSearch={setSearchQuery} 
        onOpenSettings={() => setShowSettings(true)}
      />
      
      {showSettings && (
        <SettingsModal 
          shirts={shirts}
          onImport={handleImportData}
          onClose={() => setShowSettings(false)}
        />
      )}
      
      {showLoginModal && (
        <LoginModal 
          onLogin={handleLogin} 
          onClose={() => {
            setShowLoginModal(false);
            setPendingAction(null);
          }} 
          title={pendingAction?.type === 'delete' ? 'Excluir Camisa' : 'Adicionar Camisa'}
        />
      )}
      
      <main className="flex-1 pb-28 pt-2">
        {isLoading ? (
          <div className="flex h-64 items-center justify-center">
            <span className="material-symbols-outlined animate-spin text-3xl text-primary">progress_activity</span>
          </div>
        ) : (
          <div className="grid grid-cols-[repeat(auto-fit,minmax(160px,1fr))] gap-x-4 gap-y-6 p-4 animate-in fade-in duration-500">
            {filteredShirts.length > 0 ? (
              filteredShirts.map((shirt) => (
                <ShirtCard 
                  key={shirt.id} 
                  shirt={shirt} 
                  onDelete={handleDeleteRequest}
                />
              ))
            ) : (
              <div className="col-span-full flex flex-col items-center justify-center py-20 text-gray-400">
                <span className="material-symbols-outlined text-5xl mb-2 opacity-50">
                  {searchQuery ? 'search_off' : (activeTab === 'collection' ? 'checkroom' : 'person')}
                </span>
                <p>{searchQuery ? 'Nenhum resultado encontrado.' : 'Nenhuma camisa encontrada.'}</p>
                <p className="text-xs mt-2 opacity-60">
                   {shirts.length === 0 ? "Banco de dados vazio ou erro de conexão" : "Conectado ao Supabase"}
                </p>
              </div>
            )}
          </div>
        )}
      </main>

      <BottomNav 
        activeTab={activeTab} 
        onTabChange={setActiveTab} 
        onAddClick={handleAddRequest}
      />
    </div>
  );
};

export default App;
