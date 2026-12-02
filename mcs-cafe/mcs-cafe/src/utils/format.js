export const brl = (value) => `R$ ${Number(value || 0).toFixed(2).replace('.', ',')}`;

export const dateTime = (ts) => {
  const d = ts && typeof ts.toDate === 'function' ? ts.toDate() : null;
  return d ? d.toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' }) : '';
};

export const STATUS = {
  novo: 'Novo',
  preparando: 'Preparando',
  pronto: 'Pronto',
  entregue: 'Entregue',
  cancelado: 'Cancelado',
};

export const NEXT_STATUS = { novo: 'preparando', preparando: 'pronto', pronto: 'entregue' };

export const authError = (e) => {
  const code = (e && e.code) || '';
  if (code.includes('invalid-credential') || code.includes('wrong-password') || code.includes('user-not-found')) return 'E-mail ou senha incorretos.';
  if (code.includes('email-already-in-use')) return 'Este e-mail já está cadastrado.';
  if (code.includes('weak-password')) return 'A senha precisa ter pelo menos 6 caracteres.';
  if (code.includes('invalid-email')) return 'E-mail inválido.';
  if (code.includes('network')) return 'Sem conexão com a internet.';
  if (code.includes('invalid-api-key')) return 'Chave do Firebase inválida. Confira o arquivo .env.';
  return 'Não foi possível concluir. Tente novamente.';
};
