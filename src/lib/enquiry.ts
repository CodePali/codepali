export const enquiryLimits = { name: 100, email: 254, message: 5000 };

export type EnquiryField = keyof typeof enquiryLimits;
export type Enquiry = Record<EnquiryField, string>;
export type EnquiryErrors = Partial<Record<EnquiryField, string>>;

function read(data: FormData, field: EnquiryField) {
  const value = data.get(field);
  // Browsers submit line breaks as CRLF, which would count twice towards limits.
  return typeof value === "string" ? value.replace(/\r\n/g, "\n").trim() : "";
}

export function parseEnquiry(data: FormData) {
  const enquiry: Enquiry = {
    // The name is used in the email subject, so keep it on one line.
    name: read(data, "name").replace(/\s+/g, " "),
    email: read(data, "email"),
    message: read(data, "message"),
  };
  const errors: EnquiryErrors = {};

  if (!enquiry.name) {
    errors.name = "Enter your name.";
  } else if (enquiry.name.length > enquiryLimits.name) {
    errors.name = `Use ${enquiryLimits.name} characters or fewer.`;
  }

  if (
    enquiry.email.length > enquiryLimits.email ||
    !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(enquiry.email)
  ) {
    errors.email = "Enter a valid email address, like name@example.com.";
  }

  if (!enquiry.message) {
    errors.message = "Tell us a little about your project.";
  } else if (enquiry.message.length > enquiryLimits.message) {
    errors.message = `Use ${enquiryLimits.message} characters or fewer.`;
  }

  return { enquiry, errors, valid: Object.keys(errors).length === 0 };
}
