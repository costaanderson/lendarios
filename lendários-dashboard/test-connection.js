
const mysql = require('mysql2');

// Configurações (Copiadas do server/index.js)
const DB_CONFIG = {
  host: '162.241.203.142',      
  user: 'onmitd99_anderson',    
  password: 'Floripa@2025', 
  database: 'onmitd99_goleiros',
  port: 3306,
  connectTimeout: 10000 // 10 segundos para desistir
};

console.log('\n========================================');
console.log('📡 TESTE DE CONEXÃO MYSQL');
console.log('========================================');
console.log(`Target Host: ${DB_CONFIG.host}`);
console.log(`User:        ${DB_CONFIG.user}`);
console.log(`Database:    ${DB_CONFIG.database}`);
console.log('----------------------------------------');
console.log('⏳ Tentando conectar... (Pode levar até 10s)');

const connection = mysql.createConnection(DB_CONFIG);

connection.connect((err) => {
  if (err) {
    console.error('\n❌ FALHA NA CONEXÃO!');
    console.error('----------------------------------------');
    console.error(`Código do Erro: ${err.code}`);
    console.error(`Mensagem:       ${err.message}`);
    console.error('----------------------------------------');

    if (err.code === 'ETIMEDOUT') {
      console.log('💡 DIAGNÓSTICO: TIMEOUT (Bloqueio de Firewall)');
      console.log('   O servidor MySQL não respondeu. Isso acontece 99% das vezes porque');
      console.log('   o IP do seu computador não está autorizado no cPanel.');
      console.log('   -> Vá no cPanel > Remote MySQL > Adicione seu IP.');
    } else if (err.code === 'ER_ACCESS_DENIED_ERROR') {
      console.log('💡 DIAGNÓSTICO: SENHA OU USUÁRIO INCORRETOS');
      console.log('   O servidor recusou a senha ou o nome de usuário.');
    } else if (err.code === 'ECONNREFUSED') {
      console.log('💡 DIAGNÓSTICO: CONEXÃO RECUSADA');
      console.log('   O IP existe, mas não há banco rodando na porta 3306 ou o firewall bloqueou.');
    } else if (err.code === 'ENOTFOUND') {
      console.log('💡 DIAGNÓSTICO: ENDEREÇO NÃO ENCONTRADO');
      console.log('   O host (IP/Domínio) digitado não existe.');
    }

    process.exit(1);
  }

  console.log('\n✅ CONEXÃO ESTABELECIDA COM SUCESSO!');
  console.log('----------------------------------------');
  console.log('🧪 Testando query simples (SELECT 1+1)...');

  connection.query('SELECT 1 + 1 AS solution', (error, results, fields) => {
    if (error) {
        console.error('❌ Erro na query:', error);
    } else {
        console.log(`✅ Resposta do Banco: 1 + 1 = ${results[0].solution}`);
        console.log('\n🎉 O BANCO DE DADOS ESTÁ FUNCIONANDO PERFEITAMENTE!');
    }
    connection.end();
  });
});
