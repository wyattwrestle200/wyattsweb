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
          scale: 1.03,
          y: -2,
        }}
        whileTap={{ 
          scale: 0.97,
        }}
        transition={{ 
          type: "spring", 
          stiffness: 400, 
          damping: 17 
        }}
        className="inline-block"
      >
        <motion.div
          animate={isPressed ? {
            boxShadow: [
              "0 0 0px hsl(var(--accent) / 0)",
              "0 0 20px hsl(var(--accent) / 0.4)",
              "0 0 0px hsl(var(--accent) / 0)",
            ],
          } : {}}
          transition={{ duration: 0.3 }}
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
