export const CONTACTS = {
  phoneNumber: {
    label: '+90 540 024 2909',
    number: '905400242909',
  },

  location: {
    label: 'İzmir, Türkiye',
  },

  instagram: {
    label: '@atlasboardpaddle',
    url: 'https://instagram.com/atlasboardpaddle',
  },
};

const rentMessage = encodeURI(
  'Merhaba, board kiralamak istiyorum. Bilgi alabilir miyim?',
);

export function whatsappUrl(text = rentMessage) {
  return `https://wa.me/${CONTACTS.phoneNumber.number}?text=${text}`;
}
