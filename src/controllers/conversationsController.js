/**
 * ZapAuto - Controller de Conversas
 */

const db              = require('../config/database');
const whatsappService = require('../services/whatsappService');

/**
 * Busca e importa histórico de mensagens do WhatsApp para um número
 */
async function fetchHistory(req, res) {
  const { number } = req.params;
  const limit = parseInt(req.query.limit) || 200;
  try {
    const result = await whatsappService.fetchChatHistory(number, limit);
    res.json({ success: true, ...result });
  } catch (err) {
    res.json({ success: false, error: err.message });
  }
}

/**
 * Lista todos os contatos com a última mensagem de cada um
 */
function getConversations(req, res) {
  const contacts = db.prepare(`
    SELECT
      from_number,
      MAX(from_name) as from_name,
      COUNT(*)       as total,
      MAX(received_at) as last_at,
      (SELECT body FROM messages m2
       WHERE m2.from_number = m.from_number
       ORDER BY received_at DESC LIMIT 1) as last_body
    FROM messages m
    GROUP BY from_number
    ORDER BY last_at DESC
  `).all();

  const selected = req.query.number || null;
  let messages   = [];

  if (selected) {
    messages = db.prepare(`
      SELECT * FROM messages
      WHERE from_number = ?
      ORDER BY received_at ASC
    `).all(selected);
  }

  const waStatus = whatsappService.getStatus();

  res.render('conversations', {
    title:    'Conversas',
    contacts,
    selected,
    messages,
    waStatus,
    username: req.session ? req.session.username : null
  });
}

module.exports = { getConversations, fetchHistory };
