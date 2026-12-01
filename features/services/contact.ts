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
