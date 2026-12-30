// Single responsibility: each class below has one reason to change.
// Interface segregation: consumers depend only on what they use.
export interface Sender {
  send(to: string, message: string): Promise<void>;
}

export class EmailSender implements Sender {
  readonly sent: string[] = [];
  async send(to: string, message: string): Promise<void> {
    this.sent.push(`email:${to}:${message}`);
  }
}

export class SmsSender implements Sender {
  readonly sent: string[] = [];
  async send(to: string, message: string): Promise<void> {
    this.sent.push(`sms:${to}:${message.slice(0, 160)}`);
  }
}

// Open/closed and dependency inversion: new senders need no change here.
export class Notifier {
  readonly #senders: readonly Sender[];
  constructor(senders: readonly Sender[]) {
    this.#senders = senders;
  }
  async notify(to: string, message: string): Promise<void> {
    await Promise.all(this.#senders.map((sender) => sender.send(to, message)));
  }
}
