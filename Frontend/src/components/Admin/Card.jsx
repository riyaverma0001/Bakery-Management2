import { motion } from "framer-motion";

export const Card = ({ title, value, icon }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="bg-gradient-to-br from-white via-purple-50 to-pink-50 p-6 rounded-2xl shadow-md hover:shadow-xl transition text-center border border-gray-100"
    >
      {/* {icon && (
        <img
          src={icon}
          alt={title}
          className="mx-auto w-12 h-12 mb-4"
        />
      )} */}
      <h3 className="text-[#aa5fa4] font-semibold mb-2 text-lg">
        {title}
      </h3>
      <p className="text-3xl font-bold text-gray-800">{value}</p>
    </motion.div>
  );
};
