import { createContext, useState, useRef, useEffect } from 'react';
import emailjs from 'emailjs-com';

const ContactContext = createContext();

export const ContactProvider = ({ children }) => {



    const [emailSent, setEmailSent] = useState(false);
    const form = useRef();
    useEffect(() => {
        // Check if the email is sent and reset the form if true
        if (emailSent) {
            form.current.reset();
        }
    }, [emailSent]);

    const sendEmail = (e, onSuccess) => {
        e.preventDefault();

        emailjs
            .sendForm(
                "service_ufsk25q",
                "template_2espi5b",
                form.current,
                "29czTkNHRxuNqUsVz"
            )
            .then(
                (result) => {
                    console.log(result.text);
                    if (onSuccess) onSuccess(); // call toast
                    form.current.reset(); // reset form
                },
                (error) => {
                    console.log(error.text);
                }
            );
    };


    return (
        <ContactContext.Provider value={{ form, emailSent, sendEmail }}>
            {children}
        </ContactContext.Provider>
    );
};

export default ContactContext;
