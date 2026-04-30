import { Clock, PhoneCall } from 'lucide-react';


const Footer = () => {
    const openingHours = 9;
    const closingHours = 18;
    const currentHour = new Date().getHours();
    const currentDay = new Date().getDay();

    const isWeekend = currentDay === 0 || currentDay === 6;
    const isOpen = isWeekend && currentHour >= openingHours && currentHour < closingHours;

    const openELement = (
      <div className='flex justify-between'>
        <span className='flex gap-2 items-center'><Clock /><p>We are open from {openingHours}:00 to {closingHours}:00</p></span>
        <span className='flex gap-2 items-center'><PhoneCall /> <p>Call us at 123-456-7890</p></span>
      </div>  
    )

    const closedElement = (
      <div className='flex justify-between p-4'>
        <span className='flex gap-2 items-center'><Clock /> <p>We are closed. Our working hours are from {openingHours}:00 to {closingHours}:00</p></span> 
        <span className='flex gap-2 items-center'><PhoneCall /> <p>Call us at 123-456-7890</p></span>
        </div>
    )


  return (
    <footer className='bg-fuchsia-800'>
        <p>{isOpen ? openELement : closedElement}</p>
    </footer>
  )
}

export default Footer