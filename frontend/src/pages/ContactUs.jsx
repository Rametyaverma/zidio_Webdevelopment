import {
  Phone,
  MapPin,
  Instagram,
  MessageCircle,
  Linkedin,
} from "lucide-react";

export default function ContactUs() {
  return (
    <div className="max-w-lg mx-auto bg-gray-900 p-8 rounded-2xl shadow-lg border border-gray-700">
      <h1 className="text-3xl font-bold text-white mb-6 text-center">
        Contact Us
      </h1>

      <div className="space-y-5">
        <div className="flex items-center space-x-3">
          <Phone className="w-6 h-6 text-blue-400" />
          <span className="text-lg text-gray-200">+91 9305914197</span>
        </div>

        <div className="flex items-center space-x-3">
          <MapPin className="w-6 h-6 text-red-400" />
          <span className="text-lg text-gray-200">
            Kamla Nehru Institute of Technology, Sultanpur, India
          </span>
        </div>

        <div className="flex items-center space-x-3">
          <Instagram className="w-6 h-6 text-pink-500" />
          <a
            href="https://www.instagram.com/rametya/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-lg text-gray-200 hover:underline"
          >
            @rametyaverma
          </a>
        </div>

        <div className="flex items-center space-x-3">
          <MessageCircle className="w-6 h-6 text-green-400" />
          <a
            href="https://wa.me/919305914197"
            target="_blank"
            rel="noopener noreferrer"
            className="text-lg text-gray-200 hover:underline"
          >
            Chat on WhatsApp
          </a>
        </div>

        <div className="flex items-center space-x-3">
          <Linkedin className="w-6 h-6 text-blue-500" />
          <a
            href="https://www.linkedin.com/in/rametya-verma-021737310"
            target="_blank"
            rel="noopener noreferrer"
            className="text-lg text-gray-200 hover:underline"
          >
            linkedin.com/in/rametyaverma
          </a>
        </div>
      </div>
    </div>
  );
}
