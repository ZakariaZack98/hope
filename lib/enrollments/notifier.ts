import { WhatsappDeliveryStatus } from "./types"

/**
 * Interface for sending consent links via WhatsApp.
 */
export interface ConsentLinkNotifier {
  sendGuardianConsentLink(input: {
    enrollmentId: string
    guardianPhoneNormalized: string
    consentUrl: string
    expiresAt: string
  }): Promise<{ deliveryStatus: WhatsappDeliveryStatus; sentAt?: string; error?: string }>
}

/**
 * Mock WhatsApp notifier returning MOCK_SENT status.
 * Security notice: Never logs phone numbers, tokens, or URLs.
 */
export class MockConsentLinkNotifier implements ConsentLinkNotifier {
  async sendGuardianConsentLink(input: {
    enrollmentId: string
    guardianPhoneNormalized: string
    consentUrl: string
    expiresAt: string
  }): Promise<{ deliveryStatus: WhatsappDeliveryStatus; sentAt?: string; error?: string }> {
    // SECURITY: Do NOT log guardianPhoneNormalized or consentUrl.
    return {
      deliveryStatus: "MOCK_SENT",
      sentAt: new Date().toISOString(),
    }
  }
}

let notifierInstance: ConsentLinkNotifier | null = null

export function getConsentLinkNotifier(): ConsentLinkNotifier {
  if (!notifierInstance) {
    notifierInstance = new MockConsentLinkNotifier()
  }
  return notifierInstance
}
