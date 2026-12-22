import type { PropsWithChildren } from "react";
import FooterFour from '@/layouts/footers/FooterFour'
import HeaderFive from '@/layouts/headers/HeaderFive'
import ContactArea from './ContactArea'

const Contact = ({ children }: PropsWithChildren) => {
   return (
      <>
         <HeaderFive />
         <ContactArea>{children}</ContactArea>
         <FooterFour />
      </>
   )
}

export default Contact
