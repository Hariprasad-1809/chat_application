import { format, isToday, isYesterday, formatDistanceToNow } from 'date-fns';

export function formatMessageTime(dateString) {
  if (!dateString) return '';
  const date = new Date(dateString);
  return format(date, 'HH:mm');
}

export function formatChatPreviewTime(dateString) {
  if (!dateString) return '';
  const date = new Date(dateString);
  if (isToday(date)) {
    return format(date, 'HH:mm');
  }
  if (isYesterday(date)) {
    return 'Yesterday';
  }
  return format(date, 'dd/MM/yyyy');
}

export function formatLastSeen(dateString) {
  if (!dateString) return '';
  const date = new Date(dateString);
  if (isToday(date)) {
    return `today at ${format(date, 'HH:mm')}`;
  }
  return `${formatDistanceToNow(date)} ago`;
}
