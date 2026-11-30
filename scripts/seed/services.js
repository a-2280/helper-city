import { routable } from './helpers'

const service = (title, category, icon, description) => routable('service', title, { category, icon, description })

export default async function services() {
    return [
        service('Utilities', 'everyday', 'utilities', 'Pay a bill, arrange service, or get help with your account.'),
        service('Garbage collection', 'everyday', 'trash', 'Find collection information for your address and get help with a missed pickup.'),
        service('Streets and snow', 'everyday', 'snow', 'Find street information and the right contact for a problem.'),
        service('Building and zoning', 'property', 'building', 'Start with Helper’s zoning requirements. Carbon County handles building permits and inspections.'),
        service('Business licenses', 'property', undefined, 'Find the next step for opening or renewing a business in Helper.'),
        service('Short-term rentals', 'property', undefined, 'Ask the city which approvals apply to your property before you make plans to operate.'),
        service('Report a problem', 'assistance', 'report', 'Choose the kind of help you need.'),
        service('Public safety', 'assistance', undefined, 'Find the right contact for emergencies, police response, and department questions.'),
        service('Court information', 'assistance', 'gavel', 'Use the court named on your citation or notice for questions about a case, hearing, or payment.'),
        service('Animal services', 'assistance', undefined, 'Find dog-licensing information and help with an animal concern.'),
        service('Cemetery information', 'assistance', undefined, 'City Hall can help with visiting information, records, and arrangements.'),
    ]
}
