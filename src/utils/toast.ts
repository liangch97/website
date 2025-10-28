export type ToastVariant = 'info' | 'success' | 'warning' | 'error';

export interface ToastMessage {
  id: string;
  title?: string;
  message: string;
  variant: ToastVariant;
  duration?: number;
}

type Subscriber = (toast: ToastMessage) => void;

class ToastManager {
  private subscribers: Set<Subscriber> = new Set();

  subscribe(subscriber: Subscriber) {
    this.subscribers.add(subscriber);
    return () => this.subscribers.delete(subscriber);
  }

  publish(toast: Omit<ToastMessage, 'id'>) {
    const id = `${Date.now()}-${Math.random()}`;
    const message: ToastMessage = {
      id,
      duration: 5000,
      ...toast,
    };

    this.subscribers.forEach((subscriber) => subscriber(message));
    return id;
  }

  publishSuccess(message: string, title?: string) {
    return this.publish({ message, title, variant: 'success' });
  }

  publishError(message: string, title?: string) {
    return this.publish({ message, title, variant: 'error' });
  }
}

export const toastManager = new ToastManager();
