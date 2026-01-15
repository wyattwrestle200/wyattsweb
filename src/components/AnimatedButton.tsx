import { motion } from "framer-motion";
import { Button, ButtonProps } from "@/components/ui/button";
import { forwardRef, useState } from "react";

interface AnimatedButtonProps extends ButtonProps {
  children: React.ReactNode;
}

const AnimatedButton = forwardRef<HTMLButtonElement, AnimatedButtonProps>(
  ({ children, onClick, ...props }, ref) => {
    const [isPressed, setIsPressed] = useState(false);

    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      setIsPressed(true);
      setTimeout(() => setIsPressed(false), 300);
      onClick?.(e);
    };

    return (
      <motion.div
        whileHover={{ 
          scale: 1.05,
          rotateX: -5,
          rotateY: 5,
          z: 20,
        }}
        whileTap={{ 
          scale: 0.95,
          rotateX: 10,
          rotateY: -5,
        }}
        transition={{ 
          type: "spring", 
          stiffness: 400, 
          damping: 17 
        }}
        style={{ 
          perspective: "1000px",
          transformStyle: "preserve-3d",
        }}
        className="inline-block"
      >
        <motion.div
          animate={isPressed ? {
            boxShadow: [
              "0 0 0px hsl(var(--primary) / 0)",
              "0 0 30px hsl(var(--primary) / 0.6)",
              "0 0 60px hsl(var(--primary) / 0.3)",
              "0 0 0px hsl(var(--primary) / 0)",
            ],
          } : {}}
          transition={{ duration: 0.4 }}
          className="rounded-xl"
        >
          <Button
            ref={ref}
            onClick={handleClick}
            {...props}
          >
            {children}
          </Button>
        </motion.div>
      </motion.div>
    );
  }
);

AnimatedButton.displayName = "AnimatedButton";

export default AnimatedButton;
