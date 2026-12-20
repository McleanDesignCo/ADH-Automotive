import { CheckCircleIcon, XMarkIcon } from '@heroicons/react/20/solid'
import { Container } from './Container'
import Marquee from 'react-fast-marquee'

export default function Announcement() {
  return (

      <div className="relative z-[99] bg-green-50 p-4">
      <Container>
        <div className="flex items-center justify-center text-center max-w-2xl mx-auto text-xs">
          <div className="flex flex-shrink-0 items-center gap-2">
            <CheckCircleIcon
              aria-hidden="true"
              className="h-5 w-5 text-green-400"
            />
            <span className="font-bold uppercase text-green-800"> Use Code: OIL120 </span>
          </div>
          <div className="ml-3">
       
              <p className="font-medium text-green-800">
              New year offer throughout January 2027 <strong>Oil Service £120 </strong><span className='underline underline-offset-2'>T&C's apply.</span>.

              </p>
 
          </div>
        </div>
      </Container>
    </div>

    
  )
}
