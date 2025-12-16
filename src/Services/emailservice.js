import emailjs from '@emailjs/browser';

export const sendEmail = async (formData) => {
  try {
    await emailjs.send(
      'service_irpmua8',
      'template_b6ll0gj',
      formData,
      'ykk7YdEpcTorCZPFW'
    );
    return { success: true };
  } catch (error) {
    return { success: false };
  }
};