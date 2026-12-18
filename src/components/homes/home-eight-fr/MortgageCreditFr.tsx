"use client"
import { CmsText, CmsMedia } from "@/components/studio/SiteContent";
import { useState } from "react"
import Image from "next/image"
import { toast } from "react-toastify"

import titleShape from "@/assets/images/shape/title_shape_06.svg";

const MortgageCreditFr = () => {
   const [formData, setFormData] = useState({
      name: "",
      email: "",
      phone: "",
   });
   const [isSubmitting, setIsSubmitting] = useState(false);

   const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const { name, value } = e.target;
      setFormData((prev) => ({ ...prev, [name]: value }));
   };

   const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();

      // Validation
      if (!formData.name || !formData.email || !formData.phone) {
         toast.error("Veuillez remplir tous les champs");
         return;
      }

      setIsSubmitting(true);

      try {
         const response = await fetch("/api/send-mortgage-email", {
            method: "POST",
            headers: {
               "Content-Type": "application/json",
            },
            body: JSON.stringify(formData),
         });

         const data = await response.json();

         if (response.ok) {
            toast.success("Demande envoyée avec succès ! Nous vous contacterons bientôt.");
            setFormData({ name: "", email: "", phone: "" });
         } else {
            toast.error(data.error || "Échec de l'envoi de la demande. Veuillez réessayer.");
         }
      } catch (error) {
         console.error("Error submitting form:", error);
         toast.error("Une erreur s'est produite. Veuillez réessayer plus tard.");
      } finally {
         setIsSubmitting(false);
      }
   };

   return (
      <div className="block-feature-four mt-80 xl-mt-60 md-mt-40">
         <div className="container">
            <div className="row align-items-center">
               <div className="col-lg-6 d-flex">
                  <div className="pe-xxl-5 me-xl-4 pt-100 xl-pt-80 pb-45 w-100 h-100 wow fadeInLeft">
                     <div className="title-one mb-60 lg-mb-40">
                        <div className="upper-title">PRÊT HYPOTHÉCAIRE</div>
                        <h3>Besoin d&apos;un <span>Prêt<Image src={titleShape} alt="" className="lazy-img" /></span> Hypothécaire ?</h3>
                        <CmsText as="p" field="components.homes.home-eight-fr.MortgageCreditFr.p.1" kind="text" className="fs-24 color-dark">Nous vous guiderons tout au long du processus. Laissez vos coordonnées et nous vous contacterons.</CmsText>
                     </div>
                     <form onSubmit={handleSubmit} className="me-xl-4">
                        <input 
                           type="text" 
                           name="name"
                           value={formData.name}
                           onChange={handleChange}
                           placeholder="Votre nom complet..." 
                           className="mb-3"
                           disabled={isSubmitting}
                           required
                        />
                        <input 
                           type="email" 
                           name="email"
                           value={formData.email}
                           onChange={handleChange}
                           placeholder="Votre adresse e-mail..." 
                           className="mb-3"
                           disabled={isSubmitting}
                           required
                        />
                        <input 
                           type="tel" 
                           name="phone"
                           value={formData.phone}
                           onChange={handleChange}
                           placeholder="Votre numéro de téléphone..." 
                           className="mb-3"
                           disabled={isSubmitting}
                           required
                        />
                        <button type="submit" disabled={isSubmitting}>
                           {isSubmitting ? "Envoi en cours..." : "Demander une Consultation"}
                        </button>
                     </form>
                     <div className="fs-16 mt-20 opacity-75">*Réponse dans les 24 heures</div>
                  </div>
               </div>

               <div className="col-lg-6 d-flex">
                  <div className="w-100 h-100 ms-lg-5 wow fadeInRight d-flex flex-column align-items-center justify-content-start pt-100 xl-pt-80">
                     <div style={{ maxWidth: '800px', width: '100%' }}>
                        <CmsMedia as={Image} field="components.homes.home-eight-fr.MortgageCreditFr.Image.1" kind="image" altField="components.homes.home-eight-fr.MortgageCreditFr.alt.1"
                           src="/assets/images/media/morgage_house.png"
                           alt="Crédit Hypothécaire"
                           width={800}
                           height={800}
                           style={{ width: '100%', height: 'auto', display: 'block' }}
                        />
                     </div>
                     
                     {/* Text below image */}
                     <div className="text-center mt-4">
                        <CmsText as="h3" field="components.homes.home-eight-fr.MortgageCreditFr.h3.1" kind="text" className="mb-3">Financement</CmsText>
                        <CmsText as="h4" field="components.homes.home-eight-fr.MortgageCreditFr.h4.1" kind="text" className="color-dark mb-2">Pour votre prochaine maison</CmsText>
                        <CmsText as="p" field="components.homes.home-eight-fr.MortgageCreditFr.p.2" kind="text" className="fs-18 opacity-75">Taux compétitifs et conseils personnalisés</CmsText>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </div>
   )
}

export default MortgageCreditFr
