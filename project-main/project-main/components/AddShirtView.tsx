import React, { useState, useRef } from 'react';
import { Shirt } from '../types';

interface AddShirtViewProps {
  onClose: () => void;
  onSave: (shirt: Shirt) => void;
}

interface MediaPreview {
  url: string;
  type: 'image' | 'video';
}

export const AddShirtView: React.FC<AddShirtViewProps> = ({ onClose, onSave }) => {
  const [mediaFiles, setMediaFiles] = useState<MediaPreview[]>([]);
  const [name, setName] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Função para comprimir imagem
  const compressImage = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = (event) => {
        const img = new Image();
        img.src = event.target?.result as string;
        img.onload = () => {
          const canvas = document.createElement('canvas');
          // Define uma largura máxima razoável
          const MAX_WIDTH = 1200; 
          const scaleSize = MAX_WIDTH / img.width;
          
          if (scaleSize < 1) {
              canvas.width = MAX_WIDTH;
              canvas.height = img.height * scaleSize;
          } else {
              canvas.width = img.width;
              canvas.height = img.height;
          }

          const ctx = canvas.getContext('2d');
          if (!ctx) {
            reject(new Error("Canvas context not available"));
            return;
          }
          
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          
          // Converte para JPEG com 80% de qualidade
          resolve(canvas.toDataURL('image/jpeg', 0.8)); 
        };
        img.onerror = (error) => reject(error);
      };
      reader.onerror = (error) => reject(error);
    });
  };

  const handleFileSelect = async (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files.length > 0) {
      setIsProcessing(true);
      const files = Array.from(event.target.files) as File[];
      
      try {
        const newFiles = await Promise.all(
          files.map(async (file) => {
            const isVideo = file.type.startsWith('video');
            let resultUrl = '';

            if (isVideo) {
              resultUrl = await new Promise<string>((resolve, reject) => {
                const reader = new FileReader();
                reader.readAsDataURL(file);
                reader.onload = () => resolve(reader.result as string);
                reader.onerror = (error) => reject(error);
              });
            } else {
              resultUrl = await compressImage(file);
            }

            return {
              url: resultUrl,
              type: isVideo ? 'video' : 'image',
            } as MediaPreview;
          })
        );
        
        setMediaFiles((prev) => [...prev, ...newFiles]);
      } catch (error) {
        console.error("Error reading files", error);
        alert("Erro ao processar imagens. Tente novamente.");
      } finally {
        setIsProcessing(false);
      }
      
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const removeMedia = (index: number) => {
    setMediaFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const generateId = () => {
    return Date.now().toString(36) + Math.random().toString(36).substring(2);
  };

  const handleSave = () => {
    if (!name) {
      alert('Por favor, preencha o Nome da Camisa.');
      return;
    }

    const newShirt: Shirt = {
      id: generateId(),
      name: name,
      category: '', 
      year: '',     
      description: '', 
      media: mediaFiles.map(m => ({
        type: m.type,
        url: m.url
      }))
    };

    onSave(newShirt);
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-background-light dark:bg-background-dark overflow-y-auto animate-in slide-in-from-bottom-10 duration-300">
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileSelect}
        className="hidden"
        multiple
        accept="image/*,video/*"
      />

      <header className="sticky top-0 z-10 flex h-16 items-center border-b border-gray-200/80 dark:border-white/10 bg-background-light/80 dark:bg-background-dark/80 px-4 backdrop-blur-sm">
        <button 
          onClick={onClose}
          className="flex size-10 items-center justify-center text-gray-600 dark:text-white transition-colors hover:bg-gray-200/50 dark:hover:bg-gray-800/50 rounded-full"
        >
          <span className="material-symbols-outlined">arrow_back_ios_new</span>
        </button>
        <h1 className="flex-1 text-center text-lg font-bold text-gray-900 dark:text-white">
          Adicionar Nova Camisa
        </h1>
        <button 
          onClick={onClose}
          className="flex items-center justify-center text-primary px-2 py-1 rounded-lg hover:bg-primary/10 transition-colors"
        >
          <span className="text-base font-bold leading-normal tracking-[0.015em]">Cancelar</span>
        </button>
      </header>

      <main className="flex-1 px-4 py-6">
        <div className="flex flex-col gap-8">
          <section>
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-lg font-bold leading-tight tracking-[-0.015em] text-gray-900 dark:text-white">
                Fotos e Vídeos
              </h2>
              {mediaFiles.length > 0 && (
                <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded-full">
                  {mediaFiles.length} item(s)
                </span>
              )}
            </div>
            
            {mediaFiles.length === 0 ? (
              <>
                <p className="mb-4 text-sm text-gray-500 dark:text-gray-400">
                  Adicione as melhores imagens da sua camisa.
                </p>
                <div 
                  onClick={!isProcessing ? triggerFileInput : undefined}
                  className={`flex flex-col items-center gap-6 rounded-xl border-2 border-dashed border-gray-300 dark:border-[#3b4754] px-6 py-10 bg-gray-50/50 dark:bg-transparent transition-colors hover:bg-gray-100/50 dark:hover:bg-white/5 cursor-pointer group ${isProcessing ? 'opacity-50 pointer-events-none' : ''}`}
                >
                  <div className="flex size-14 items-center justify-center rounded-full bg-primary/20 text-primary group-hover:scale-110 transition-transform">
                    {isProcessing ? (
                       <span className="material-symbols-outlined animate-spin">progress_activity</span>
                    ) : (
                       <span className="material-symbols-outlined !text-4xl">add_photo_alternate</span>
                    )}
                  </div>
                  <div className="flex max-w-[480px] flex-col items-center gap-2">
                    <p className="text-lg font-bold leading-tight tracking-[-0.015em] text-gray-900 dark:text-white">
                      {isProcessing ? 'Processando...' : 'Adicionar Mídia'}
                    </p>
                    <p className="text-center text-sm font-normal leading-normal text-gray-500 dark:text-gray-400">
                      Faça upload de fotos e vídeos da sua camisa
                    </p>
                  </div>
                  {!isProcessing && (
                    <button className="flex h-12 min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-xl bg-primary px-6 text-base font-bold text-white shadow-lg shadow-primary/20 hover:bg-primary/90 transition-colors">
                      <span className="truncate">Selecionar Arquivos</span>
                    </button>
                  )}
                </div>
              </>
            ) : (
              <div className="flex gap-3 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide -mx-4 px-4">
                {mediaFiles.map((file, index) => (
                  <div key={index} className="relative flex-shrink-0 w-40 aspect-[3/4] rounded-lg overflow-hidden snap-center group shadow-md border border-gray-200 dark:border-gray-800">
                    {file.type === 'image' ? (
                      <img src={file.url} alt={`Preview ${index}`} className="w-full h-full object-cover" />
                    ) : (
                      <video src={file.url} className="w-full h-full object-cover" muted />
                    )}
                    
                    <button 
                      type="button"
                      onClick={(e) => { 
                        e.stopPropagation(); 
                        e.preventDefault();
                        removeMedia(index); 
                      }}
                      className="absolute top-2 right-2 flex h-8 w-8 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-sm transition-colors hover:bg-red-600 active:scale-95"
                    >
                      <span className="material-symbols-outlined !text-lg">close</span>
                    </button>

                    {file.type === 'video' && (
                      <div className="absolute bottom-2 left-2 pointer-events-none">
                         <span className="material-symbols-outlined text-white drop-shadow-md">videocam</span>
                      </div>
                    )}
                  </div>
                ))}
                
                <button 
                  onClick={!isProcessing ? triggerFileInput : undefined}
                  className="flex-shrink-0 w-24 aspect-[3/4] rounded-lg border-2 border-dashed border-gray-300 dark:border-gray-700 flex flex-col items-center justify-center gap-2 hover:bg-gray-100 dark:hover:bg-white/5 transition-colors snap-center text-gray-500 dark:text-gray-400"
                >
                  {isProcessing ? (
                    <span className="material-symbols-outlined animate-spin">progress_activity</span>
                  ) : (
                    <>
                      <span className="material-symbols-outlined">add_circle</span>
                      <span className="text-xs font-medium">Adicionar</span>
                    </>
                  )}
                </button>
              </div>
            )}
          </section>

          <section className="flex flex-col gap-4">
            <label className="flex flex-col">
              <p className="pb-2 text-base font-medium leading-normal text-gray-900 dark:text-white">
                Nome da Camisa
              </p>
              <input 
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="form-input h-14 w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg border border-gray-300 dark:border-[#3b4754] bg-white dark:bg-[#1c2127] p-[15px] text-base font-normal leading-normal text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-[#9dabb9] focus:border-primary focus:outline-0 focus:ring-1 focus:ring-primary transition-colors" 
                placeholder="Ex: Camisa titular 2023" 
              />
            </label>
          </section>
        </div>
      </main>

      <footer className="sticky bottom-0 bg-background-light/80 dark:bg-background-dark/80 p-4 backdrop-blur-sm border-t border-gray-200/80 dark:border-white/5">
        <button 
          onClick={!isProcessing ? handleSave : undefined}
          disabled={isProcessing}
          className={`flex h-14 w-full cursor-pointer items-center justify-center overflow-hidden rounded-xl bg-primary text-lg font-bold text-white shadow-lg shadow-primary/30 hover:bg-primary/90 transition-all active:scale-[0.99] ${isProcessing ? 'opacity-70 cursor-not-allowed' : ''}`}
        >
          <span className="truncate">{isProcessing ? 'Enviando para Nuvem...' : 'Salvar Camisa'}</span>
        </button>
      </footer>
    </div>
  );
};