import { House, PhoneCall, Mail } from 'lucide-react';


const Header = () => {
  return (
<header className='flex justify-between items-center p-4 bg-fuchsia-800 shadow-md '>
    <div className='flex gap-2 items-center'>
        <House size={20} />
        <span className='text-lg font-bold '>Rentok</span>
    </div>
    
    <div className='flex gap-2 items-center'>
        <PhoneCall size={20} />
        <span className='text-lg'>123-456-7890</span>
    </div>

    <div className='flex gap-2 items-center'>
        <Mail size={20} />
        <span className='text-lg'>info@rentok.com</span>
    </div>
</header>
  )
}

export default Header