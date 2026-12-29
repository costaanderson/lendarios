
const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
const port = 3002; 

// ============================================================
// 👇 CONFIGURAÇÃO DO BANCO DE DADOS (Seu Banco Real)
// ============================================================
const DB_CONFIG = {
  host: '162.241.203.142',      
  user: 'onmitd99_anderson',    
  password: 'Floripa@2025', 
  database: 'onmitd99_goleiros',
  port: 3306,
  connectTimeout: 20000, // Aumentado para 20s para conexões lentas
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  timezone: '-03:00'
};

// ============================================================
// 👇 POOL DE CONEXÕES
// ============================================================
// createPool é não-bloqueante, o servidor HTTP vai subir independente do banco
const db = mysql.createPool(DB_CONFIG);

// Teste inicial de conexão (Apenas Log)
db.getConnection((err, connection) => {
    if (err) {
        console.error('⚠️ [MySQL] Aviso inicial: Não foi possível conectar ao banco na inicialização.');
        console.error(`   Motivo: ${err.code} - ${err.message}`);
        console.error('   O servidor HTTP continuará rodando, mas requisições podem falhar.');
    } else {
        console.log('✅ [MySQL] Conexão inicial estabelecida com sucesso!');
        connection.release();
    }
});

// ============================================================
// 👇 MIDDLEWARES
// ============================================================
app.use(cors({
    origin: '*', // Permite tudo (Localhost, 127.0.0.1, Rede)
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With']
}));

app.use(express.json());

app.use((req, res, next) => {
    // Log simples para debug
    console.log(`📡 [${req.method}] ${req.url}`);
    next();
});

// ============================================================
// 👇 ROTAS DA API
// ============================================================

// Rota Raiz da API - Usada para "Ping" do servidor
app.get('/api', (req, res) => {
    res.json({ message: 'API Online' });
});

app.get('/api/health', (req, res) => {
    // Tenta obter conexão do pool
    db.getConnection((err, connection) => {
        if (err) {
            console.error("⚠️ Erro Health Check:", err.message);
            // Retorna 200 OK mas com status de erro no corpo para o frontend saber
            return res.json({ 
                status: 'error', 
                message: 'Servidor Online, mas Banco Offline', 
                details: err.message 
            });
        }
        connection.release();
        res.json({ status: 'ok', message: 'Conectado ao MySQL (Schema Real)' });
    });
});

// 1. DASHBOARD
app.get('/api/dashboard', async (req, res) => {
    try {
        const [gks] = await db.promise().query("SELECT COUNT(*) as count FROM goleiros WHERE status = '1'");
        const [matchesToday] = await db.promise().query("SELECT COUNT(*) as count FROM partida WHERE data = CURDATE()");
        const [matchesMonth] = await db.promise().query("SELECT COUNT(*) as count FROM partida WHERE MONTH(data) = MONTH(CURDATE()) AND YEAR(data) = YEAR(CURDATE())");
        const [matchesWeek] = await db.promise().query("SELECT COUNT(*) as count FROM partida WHERE YEARWEEK(data, 1) = YEARWEEK(CURDATE(), 1)");

        const [dailyStats] = await db.promise().query(`
            SELECT WEEKDAY(data) as day_index, COUNT(*) as count
            FROM partida
            WHERE YEARWEEK(data, 1) = YEARWEEK(CURDATE(), 1)
            GROUP BY day_index
        `);

        const daysMap = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'];
        const chartDataValues = [0, 0, 0, 0, 0, 0, 0];

        dailyStats.forEach(stat => {
            if (stat.day_index >= 0 && stat.day_index <= 6) {
                chartDataValues[stat.day_index] = stat.count;
            }
        });

        const chartData = daysMap.map((day, index) => ({
            name: day,
            val: chartDataValues[index],
            active: (new Date().getDay() === (index + 1) % 7)
        }));

        const [nextMatches] = await db.promise().query(`
            SELECT 
                p.id, 
                p.data, 
                p.hora, 
                p.endereco, 
                p.tipocampo, 
                p.qtdgoleiros, 
                p.goleiroslocalizados,
                p.status,
                c.nomecompleto as nome_contratante
            FROM partida p
            LEFT JOIN contratante c ON p.id_contratante = c.id
            WHERE p.data >= CURDATE()
            ORDER BY p.data ASC, p.hora ASC
            LIMIT 5
        `);
        
        const formattedMatches = nextMatches.map(m => {
            const dateObj = new Date(m.data);
            const dateStr = dateObj.toLocaleDateString('pt-BR');

            return {
                id: m.id,
                title: `Jogo em ${m.tipocampo || 'Campo'}`,
                contractorName: m.nome_contratante || 'Cliente App',
                date: `${dateStr} às ${m.hora}`,
                location: m.endereco || 'Endereço não informado',
                type: m.tipocampo || 'Society',
                confirmedPlayers: m.goleiroslocalizados || 0,
                maxPlayers: m.qtdgoleiros || 1,
                status: 'confirmed',
                isRequest: false 
            };
        });

        const result = {
            stats: {
                activeGoalkeepers: gks[0].count,
                matchesToday: matchesToday[0].count,
                matchesWeek: matchesWeek[0].count, 
                matchesMonth: matchesMonth[0].count
            },
            chartData: chartData,
            nextMatches: formattedMatches
        };
        
        console.log("📤 Enviando Dashboard");
        res.json(result);
    } catch (err) {
        console.error("❌ Erro Dashboard:", err);
        res.status(500).json({ error: err.message });
    }
});

// 2. LISTA DE GOLEIROS
app.get('/api/goalkeepers', async (req, res) => {
    try {
        const [rows] = await db.promise().query("SELECT * FROM goleiros ORDER BY id DESC LIMIT 50");
        
        const goalkeepers = rows.map(row => ({
            id: row.id,
            name: row.nomecompleto,
            image: `https://ui-avatars.com/api/?name=${encodeURIComponent(row.nomecompleto)}&background=random`, 
            tags: row.tipo_campo ? [row.tipo_campo] : ["Goleiro"],
            phone: row.whatsapp || "Sem whats",
            location: `Cidade ID: ${row.cidade} - ${row.uf}`, 
            pix: row.pix || "Não informado",
            isActive: row.status == '1' 
        }));
        
        res.json(goalkeepers);
    } catch (err) {
        console.error("Erro Goleiros:", err);
        res.status(500).json({ error: err.message });
    }
});

// 3. TOGGLE STATUS GOLEIRO
app.post('/api/goalkeepers/:id/toggle', async (req, res) => {
    try {
        const { id } = req.params;
        await db.promise().query("UPDATE goleiros SET status = IF(status = '1', '2', '1') WHERE id = ?", [id]);
        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 4. LISTA DE PARTIDAS
app.get('/api/matches', async (req, res) => {
    try {
        const [rows] = await db.promise().query(`
            SELECT 
                p.*, 
                c.nomecompleto as nome_contratante 
            FROM partida p
            LEFT JOIN contratante c ON p.id_contratante = c.id
            ORDER BY p.data DESC, p.hora DESC
            LIMIT 50
        `);

        const matches = rows.map(m => {
            const dateObj = new Date(m.data);
            const dateStr = dateObj.toLocaleDateString('pt-BR');

            return {
                id: m.id,
                title: `Partida (${m.tipocampo || 'Geral'})`,
                contractorName: m.nome_contratante || 'Desconhecido',
                date: `${dateStr} às ${m.hora}`,
                location: m.endereco,
                type: m.tipocampo || 'Campo',
                confirmedPlayers: m.goleiroslocalizados,
                maxPlayers: m.qtdgoleiros,
                status: 'confirmed',
                isRequest: false
            };
        });
        res.json(matches);
    } catch (err) {
        console.error("Erro Partidas:", err);
        res.status(500).json({ error: err.message });
    }
});

// 5. DETALHES DA PARTIDA
app.get('/api/matches/:id', async (req, res) => {
    try {
        const { id } = req.params;
        
        const [matches] = await db.promise().query(`
            SELECT p.*, c.nomecompleto as nome_contratante 
            FROM partida p
            LEFT JOIN contratante c ON p.id_contratante = c.id
            WHERE p.id = ?
        `, [id]);
        
        if (matches.length === 0) return res.status(404).json({ error: 'Partida não encontrada' });
        const match = matches[0];

        const [gks] = await db.promise().query(`
            SELECT g.* 
            FROM partidagoleiro pg
            JOIN goleiros g ON pg.idgoleiro = g.id
            WHERE pg.idpartida = ?
        `, [id]);

        const assignedGoalkeepers = gks.map(row => ({
            id: row.id,
            name: row.nomecompleto,
            image: `https://ui-avatars.com/api/?name=${encodeURIComponent(row.nomecompleto)}&background=random`,
            tags: row.tipo_campo ? [row.tipo_campo] : [],
            phone: row.whatsapp,
            location: `${row.cidade}/${row.uf}`,
            pix: row.pix,
            isActive: row.status == '1'
        }));

        const dateObj = new Date(match.data);
        const dateStr = dateObj.toLocaleDateString('pt-BR');

        res.json({
            id: match.id,
            title: `Partida ${match.tipocampo}`,
            contractorName: match.nome_contratante || 'Não informado',
            date: `${dateStr} às ${match.hora}`,
            location: match.endereco,
            type: match.tipocampo || 'Campo',
            confirmedPlayers: match.goleiroslocalizados,
            maxPlayers: match.qtdgoleiros,
            status: 'confirmed',
            isRequest: false,
            assignedGoalkeepers: assignedGoalkeepers,
            price: 0
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 6. CRIAR PARTIDA
app.post('/api/matches', async (req, res) => {
    try {
        const { title, contractorName, date, location, type, maxPlayers } = req.body;
        
        // Mock de id_contratante = 1
        const sql = `
            INSERT INTO partida 
            (id_contratante, data, hora, endereco, tipocampo, qtdgoleiros, goleiroslocalizados, status, datasolicitacao) 
            VALUES (1, CURDATE(), '20:00', ?, ?, ?, 0, 1, NOW())
        `;
        
        const [result] = await db.promise().query(sql, [location, type, maxPlayers]);
        res.json({ success: true, id: result.insertId });
    } catch (err) {
        console.error("Erro Criar Partida:", err);
        res.status(500).json({ error: err.message });
    }
});

// ============================================================
// 👇 INICIALIZAÇÃO DO SERVIDOR (Com tratamento de erro de porta)
// ============================================================
const server = app.listen(port, '0.0.0.0', () => {
    console.log(`\n🚀 SERVIDOR API RODANDO!`);
    console.log(`📡 URL Local:   http://localhost:${port}`);
    console.log(`📡 URL Network: http://127.0.0.1:${port}`);
    console.log(`📝 Banco:       ${DB_CONFIG.database}\n`);
});

server.on('error', (e) => {
    if (e.code === 'EADDRINUSE') {
        console.error('\n❌ ERRO CRÍTICO: A PORTA ' + port + ' ESTÁ OCUPADA!');
        console.error('👉 Solução: Feche todos os terminais do Node.js e tente novamente.\n');
        process.exit(1);
    } else {
        console.error('❌ Erro no servidor:', e);
    }
});
