import emailjs from "emailjs-com";

const requiredConfiguration = [
  "REACT_APP_EMAILJS_SERVICE_ID",
  "REACT_APP_EMAILJS_TEMPLATE_ID",
  "REACT_APP_EMAILJS_PUBLIC_KEY",
];

/**
 * Sends the contact form through EmailJS.
 * The form element is passed because EmailJS reads field names directly.
 */
export const sendContactEmail = async (formRef) => {
  if (!formRef?.current) {
    return {
      success: false,
      error: new Error("The contact form is not available."),
    };
  }

  const missingConfiguration = requiredConfiguration.filter(
    (key) => !process.env[key]
  );

  if (missingConfiguration.length > 0) {
    return {
      success: false,
      error: new Error(
        `Missing EmailJS configuration: ${missingConfiguration.join(", ")}`
      ),
    };
  }

  try {
    // Initialize with the public key before sending to support current EmailJS clients.
    emailjs.init(process.env.REACT_APP_EMAILJS_PUBLIC_KEY);

    const result = await emailjs.sendForm(
      process.env.REACT_APP_EMAILJS_SERVICE_ID,
      process.env.REACT_APP_EMAILJS_TEMPLATE_ID,
      formRef.current
    );

    return { success: true, result };
  } catch (error) {
    return { success: false, error };
  }
};
