export function validateContactPayload(body) {
  const { name, email, message } = body ?? {};
  const trimmedName = typeof name === 'string' ? name.trim() : '';
  const trimmedEmail = typeof email === 'string' ? email.trim() : '';
  const trimmedMessage = typeof message === 'string' ? message.trim() : '';

  if (trimmedName.length < 2 || trimmedName.length > 100) {
    return { error: 'Please enter a valid name (2-100 characters).' };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail) || trimmedEmail.length > 160) {
    return { error: 'Please enter a valid email address.' };
  }
  if (trimmedMessage.length < 5 || trimmedMessage.length > 2000) {
    return { error: 'Please enter a message (5-2000 characters).' };
  }

  return {
    data: {
      name: trimmedName,
      email: trimmedEmail,
      message: trimmedMessage
    }
  };
}

export function buildAutomatedEmail({ name, email, message }) {
  const subject = `Portfolio Inquiry from ${name}`;
  const body = [
    'Hello Shahrukh,',
    '',
    'You received a new inquiry from your portfolio contact form:',
    '',
    `Name: ${name}`,
    `Email: ${email}`,
    '',
    'Message:',
    message
  ].join('\n');

  return { subject, body };
}

