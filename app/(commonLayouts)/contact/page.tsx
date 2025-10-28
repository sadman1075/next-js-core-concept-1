import Image from "next/image";
import picture from "../../../public/vercel.svg"
export const metadata={
    title:"Contact"
}

const ContactPage = () => {
    return (
        <div>
            <h1 className='text-center'>Contact page</h1>
            <br />
            <img src="https://thumbs.dreamstime.com/b/beautiful-rain-forest-ang-ka-nature-trail-doi-inthanon-national-park-thailand-36703721.jpg"
             className="mx-auto" 
             height={500}
             width={500}
             alt="nature" />
            <br />
            <h1 className="text-center">Next js image component</h1>
            <br />

            <Image 
            src={"https://thumbs.dreamstime.com/b/beautiful-rain-forest-ang-ka-nature-trail-doi-inthanon-national-park-thailand-36703721.jpg"} 
            alt="nature"
            width={500}
            height={500}
            className="mx-auto"
           
            />
            <br />
            <h1 className="text-center">Local Image Component</h1>
              <Image 
            src={picture} 
            alt="nature"
            width={500}
            height={500}
            className="mx-auto bg-black"
           
            />
        </div>
    );
};

export default ContactPage;