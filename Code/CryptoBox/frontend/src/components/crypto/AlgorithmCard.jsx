
import { motion } from 'motion/react'


function AlgorithmCard({
  title,
  description,
  image,
  color,
  icon: Icon,
  onClick
}) {

  return (

    <motion.button

      type="button"

      onClick={onClick}

      initial={{ opacity: 0, y: 40 }}

      whileInView={{ opacity: 1, y: 0 }}

      viewport={{ once: true }}

      whileHover={{
        y: -10,
        scale: 1.04,
        rotateX: 3
      }}

      whileTap={{ scale: 0.97 }}

      transition={{ duration: 0.3 }}

      style={{
        '--accent': color,
        borderColor: `${color}40`
      }}

      className="group relative w-full max-w-[260px]
        overflow-hidden rounded-2xl
        border bg-[#07111f]/80
        backdrop-blur-xl p-4 text-left
        cursor-pointer
        transition-shadow duration-500
        hover:shadow-[0_0_35px_var(--accent)]"
    >

      {/* Halo lumineux */}
      <div
        className="absolute -top-16 -right-16
          w-40 h-40 rounded-full
          blur-[65px] opacity-20
          group-hover:opacity-40
          transition-opacity duration-500"
        style={{ backgroundColor: color }}
      />

      

      {/* Illustration */}
      <div className="relative h-44
        flex items-center justify-center
        my-3 overflow-hidden rounded-xl">

        <motion.div

          animate={{ y: [0, -7, 0] }}

          transition={{
            duration: 4,
            repeat: Infinity,
            ease: 'easeInOut'
          }}

          className="w-full h-full
            flex items-center justify-center"
        >

          {image ? (

            <img
              src={image}
              alt={title}
              className="w-full h-full
                object-cover rounded-xl
                group-hover:scale-110
                transition-transform duration-500"
            />

          ) : Icon ? (

            <Icon
              size={85}
              strokeWidth={1}
              style={{
                color: color,
                filter: `drop-shadow(0 0 15px ${color})`
              }}
            />

          ) : null}

        </motion.div>

      </div>

      {/* Titre */}
      <h3
        className="relative text-lg font-bold"
        style={{ color: color }}
      >
        {title}
      </h3>

      {/* Description */}
      <p className="relative text-gray-400
        text-xs mt-2 mb-5">

        {description}

      </p>

      {/* Séparation */}
      <div
        className="h-px opacity-20"
        style={{ backgroundColor: color }}
      />

    

    </motion.button>

  )
}

export default AlgorithmCard
