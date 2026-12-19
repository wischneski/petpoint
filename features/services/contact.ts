function contactPhone(display: string) {
  const digits = `55${display.replace(/\D/g, '')}`;
  return {
    display,
    international: `+${digits}`,
    tel: `tel:+${digits}`,
    whatsapp: `https://wa.me/${digits}`,
  };
}

export const clinicContact = contactPhone('(48) 99912-0084');
export const petShopContact = contactPhone('(48) 99955-6555');
export const petShopPath = '/pet-shop-morro-da-fumaca';
export const veterinaryOnCallPath = '/plantao-veterinario-24h';

export const emergencyContactFAQ = {
  question: 'Como acionar o atendimento de emergência da PetPoint?',
  answer: `Ligue ou mande uma mensagem pelo WhatsApp para ${clinicContact.display}. Fora do horário comercial, o veterinário atende em sobreaviso. Confirme o atendimento antes de ir à clínica.`,
};

export const clinicPricingWhatsapp = `${clinicContact.whatsapp}?text=${encodeURIComponent('Olá! Gostaria de consultar os valores de consultas e serviços veterinários da PetPoint.')}`;
export const petShopPricingWhatsapp = `${petShopContact.whatsapp}?text=${encodeURIComponent('Olá! Gostaria de consultar os valores de produtos ou de banho e tosa na PetPoint.')}`;
