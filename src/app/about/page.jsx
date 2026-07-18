import Image from "next/image";
import best from "../../assets/images/best.jpg"


const AboutPage = () => {
    return (
        <div>
            <h2>This is about page</h2>
            <Image
                width="500"
                height="300"
                src="https://i.ibb.co.com/gM2F8TVw/skysports-mitchell-starc-south-africa-vs-australia-6362250.jpg"
                alt="mitchel strac"
            ></Image>

            <Image
                src="https://images.unsplash.com/photo-1783254226024-75b34752219b"
                alt="shada pic"
                width="500"
                height="300"
            ></Image>
            <Image
                src="/boss.jpg"
                alt="boss.jpg"
                width="500"
                height="300"
            ></Image>
            <Image
                width="500"
                height="300"
                alt="best.jpg"
                src={best}
            ></Image>

        </div>
    );
};

export default AboutPage;