import { keyed, link, ref } from './helpers'

export default async function paymentsPage() {
    return [
        {
            _id: 'paymentsPage',
            _type: 'paymentsPage',
            title: 'Payments',
            description: 'Choose the payment you need to make.',
            heading: 'Bills and everyday services',
            options: keyed([
                {
                    _type: 'paymentOption',
                    service: ref('service-utilities'),
                    title: 'Pay a utility bill',
                    icon: 'receipt',
                    text: 'Helper uses Xpress Bill Pay for online utility payments.',
                    buttonLabel: 'Open Xpress Bill Pay',
                    helpLink: link('service-utilities', 'Utility and billing help'),
                    note: 'Xpress Bill Pay handles the payment on its own website.',
                },
                {
                    _type: 'paymentOption',
                    service: ref('service-court-information'),
                    title: 'Pay a court fine',
                    text: 'Use the court name and citation or case number on your paperwork.',
                    buttonLabel: 'Open court payment service',
                    helpLink: link('service-court-information'),
                    note: 'The Utah Courts payment service opens on a separate website.',
                },
            ]),
            contactCta: {
                heading: 'A question about a payment?',
                text: 'City Hall can help with utility billing. Contact the court on your notice for a case or fine.',
            },
        },
    ]
}
