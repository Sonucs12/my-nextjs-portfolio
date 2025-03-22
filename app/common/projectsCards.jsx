import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import styled from "styled-components";
import Image from "next/image";
const Card = ({ data }) => {
  return (
    <StyledWrapper>
      <div className="card">
        <div className="top-section">
          <div className="border" />
          <div className="icons">
            <div className="date">12 june</div>
            <div className="social-media">
              <div className="flex gap-3">
                {/* GitHub Icon */}
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FaGithub className="text-[#1b233d] hover:text-white transition duration-300 cursor-pointer text-lg" />
                </a>
                {/* View Project Icon */}
                <FaExternalLinkAlt className="text-[#1b233d] hover:text-white transition duration-300 cursor-pointer text-lg" />
              </div>
            </div>
          </div>
          <div className=" flex items-center justify-center h-full w-full">
            {/* Replace with your Next.js Image */}
            <Image
              src="/ats_resume_maker.webp"
              alt="Project Image"
              width={400}
              height={400}
              className="rounded-md"
            />
          </div>
        </div>
        <div className="bottom-section">
          <span className="title">project name</span>
          <div className="row row1">
            <div className="item">
              <span className="big-text">2626</span>
              <span className="regular-text">UI elements</span>
            </div>
            <div className="item">
              <span className="big-text">100%</span>
              <span className="regular-text">Free for use</span>
            </div>
            <div className="item">
              <span className="big-text">38,631</span>
              <span className="regular-text">Contributers</span>
            </div>
          </div>
        </div>
      </div>
    </StyledWrapper>
  );
};

const StyledWrapper = styled.div`
  .card {
    width: 230px;
    border-radius: 20px;
    background: #1b233d;
    padding: 5px;
    overflow: hidden;
    box-shadow: rgba(100, 100, 111, 0.2) 0px 7px 20px 0px;
    transition: transform 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  }

  .card:hover {
    transform: scale(1.05);
  }

  .card .top-section {
    height: 150px;
    border-radius: 15px;
    display: flex;
    flex-direction: column;
    background: linear-gradient(
      45deg,
      rgb(4, 159, 187) 0%,
      rgb(80, 246, 255) 100%
    );
    position: relative;
  }

  .card .top-section .border {
    border-bottom-right-radius: 10px;
    height: 30px;
    width: 130px;
    background: white;
    background: #1b233d;
    position: relative;
    transform: skew(-40deg);
    box-shadow: -10px -10px 0 0 #1b233d;
  }

  .card .top-section .border::before {
    content: "";
    position: absolute;
    width: 15px;
    height: 15px;
    top: 0;
    right: -15px;
    background: rgba(255, 255, 255, 0);
    border-top-left-radius: 10px;
    box-shadow: -5px -5px 0 2px #1b233d;
  }

  .card .top-section::before {
    content: "";
    position: absolute;
    top: 30px;
    left: 0;
    background: rgba(255, 255, 255, 0);
    height: 15px;
    width: 15px;
    border-top-left-radius: 15px;
    box-shadow: -5px -5px 0 2px #1b233d;
  }

  .card .top-section .icons {
    position: absolute;
    top: 0;
    width: 100%;
    height: 30px;
    display: flex;
    justify-content: space-between;
  }

  .card .top-section .icons .logo {
    height: 100%;
    aspect-ratio: 1;
    padding: 7px 0 7px 15px;
  }

  .card .top-section .icons .logo .top-section {
    height: 100%;
  }

  .card .top-section .icons .social-media {
    height: 100%;
    padding: 8px 15px;
    display: flex;
    gap: 7px;
  }

  .card .top-section .icons .social-media .svg {
    height: 100%;
    fill: #1b233d;
  }

  .card .top-section .icons .social-media .svg:hover {
    fill: white;
  }

  .card .bottom-section {
    margin-top: 15px;
    padding: 10px 5px;
  }

  .card .bottom-section .title {
    display: block;
    font-size: 17px;
    font-weight: bolder;
    color: white;
    text-align: center;
    letter-spacing: 2px;
  }

  .card .bottom-section .row {
    display: flex;
    justify-content: space-between;
    margin-top: 20px;
  }

  .card .bottom-section .row .item {
    flex: 30%;
    text-align: center;
    padding: 5px;
    color: rgba(170, 222, 243, 0.721);
  }

  .card .bottom-section .row .item .big-text {
    font-size: 12px;
    display: block;
  }

  .card .bottom-section .row .item .regular-text {
    font-size: 9px;
  }
`;

export default Card;
