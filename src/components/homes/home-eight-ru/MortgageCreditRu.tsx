"use client"
import { CmsText, CmsMedia } from "@/components/studio/SiteContent";
import { useState } from "react"
import Image from "next/image"
import { toast } from "react-toastify"

import titleShape from "@/assets/images/shape/title_shape_06.svg";

const MortgageCreditRu = () => {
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
         toast.error("Пожалуйста, заполните все поля");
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
            toast.success("Заявка успешно отправлена! Мы скоро свяжемся с вами.");
            setFormData({ name: "", email: "", phone: "" });
         } else {
            toast.error(data.error || "Не удалось отправить заявку. Попробуйте еще раз.");
         }
      } catch (error) {
         console.error("Error submitting form:", error);
         toast.error("Произошла ошибка. Попробуйте позже.");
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
                        <div className="upper-title">ИПОТЕКА</div>
                        <h3>Нужна <span>ипотека<Image src={titleShape} alt="" className="lazy-img" /></span> ?</h3>
                        <CmsText as="p" field="components.homes.home-eight-ru.MortgageCreditRu.p.1" kind="text" className="fs-24 color-dark">Мы сопроводим вас на всех этапах. Оставьте контактные данные, и мы свяжемся с вами.</CmsText>
                     </div>
                     <form onSubmit={handleSubmit} className="me-xl-4">
                        <input 
                           type="text" 
                           name="name"
                           value={formData.name}
                           onChange={handleChange}
                           placeholder="Ваше имя..." 
                           className="mb-3"
                           disabled={isSubmitting}
                           required
                        />
                        <input 
                           type="email" 
                           name="email"
                           value={formData.email}
                           onChange={handleChange}
                           placeholder="Ваш email..." 
                           className="mb-3"
                           disabled={isSubmitting}
                           required
                        />
                        <input 
                           type="tel" 
                           name="phone"
                           value={formData.phone}
                           onChange={handleChange}
                           placeholder="Ваш телефон..." 
                           className="mb-3"
                           disabled={isSubmitting}
                           required
                        />
                        <button type="submit" disabled={isSubmitting}>
                           {isSubmitting ? "Отправка..." : "Запросить консультацию"}
                        </button>
                     </form>
                     <div className="fs-16 mt-20 opacity-75">*Ответ в течение 24 часов</div>
                  </div>
               </div>

               <div className="col-lg-6 d-flex">
                  <div className="w-100 h-100 ms-lg-5 wow fadeInRight d-flex flex-column align-items-center justify-content-start pt-100 xl-pt-80">
                     <div style={{ maxWidth: '800px', width: '100%' }}>
                        <CmsMedia as={Image} field="components.homes.home-eight-ru.MortgageCreditRu.Image.1" kind="image" altField="components.homes.home-eight-ru.MortgageCreditRu.alt.1"
                           src="/assets/images/media/morgage_house.png"
                           alt="Ипотечное кредитование"
                           width={800}
                           height={800}
                           style={{ width: '100%', height: 'auto', display: 'block' }}
                        />
                     </div>
                     
                     {/* Text below image */}
                     <div className="text-center mt-4">
                        <CmsText as="h3" field="components.homes.home-eight-ru.MortgageCreditRu.h3.1" kind="text" className="mb-3">Финансирование</CmsText>
                        <CmsText as="h4" field="components.homes.home-eight-ru.MortgageCreditRu.h4.1" kind="text" className="color-dark mb-2">Для вашего следующего дома</CmsText>
                        <CmsText as="p" field="components.homes.home-eight-ru.MortgageCreditRu.p.2" kind="text" className="fs-18 opacity-75">Конкурентные ставки и персональная консультация</CmsText>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </div>
   )
}

export default MortgageCreditRu
