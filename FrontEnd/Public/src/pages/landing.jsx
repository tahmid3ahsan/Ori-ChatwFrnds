import Animation from "../assets/Landing animation/Animation/LogoAnimation.mp4";
import "./css/landing.css";
import { motion } from "motion/react";

export default function Landing() {
  return (
    //Designs
    <motion.div>
      <motion.video 
      initial = {{opacity: 1}}
      animate = {{opacity: 0}}
      transition= {{ duration: 0.4, delay: 1.4 }}
      className="background-video"
        src={Animation}
        autoPlay
        muted
        playsInline
      />
      <motion.div className="login-container">
        <motion.div 
          className="login-box"
          initial = {{ opacity: 0, borderRadius: 80, backgroundColor: "#000000"}}
          animate = {{  width:400, height:500, opacity: 1, borderRadius:10, backgroundColor: "#FAFAFA"}}
          transition= {{ duration: 0.3, delay: 1.7 }}
        >
          <motion.div className="login-content">
              <div className="login-title">Log-in</div>
              <div className="input-container">
                <div className="username-input-container">
                    <p className="input-title">Username:</p>
                    <input placeholder="gaynex_6623" type="text" className="username-input"/>
                </div>
                <div className="pass-input-container">
                    <p className="input-title">Password:</p>
                  <input placeholder="gaynexisop123" type="text" className="pass-input"/>
                </div>
              </div>
              <div className="button-container">
                  <button className="login-btn">Log-in</button> 
                  <a href="">Sign Up</a>
              </div>
              
          </motion.div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}