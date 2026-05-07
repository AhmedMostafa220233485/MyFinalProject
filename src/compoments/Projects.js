// import React, { useState } from 'react';

// const Projects = () => {
//   const [activeTab, setActiveTab] = useState('first');

//   const projectsData = [
//     { id: 1, title: 'Travel The World', img: 'https://fahimai.com/wp-content/uploads/2024/07/24.png', category: 'first' },
//     { id: 2, title: "Let's do it", img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFCNgsYHV4drL3xCWCFAVad1NJanVmTo2q7Q&s', category: 'first' },
//     { id: 3, title: 'Boost Startup', img: 'https://static.toiimg.com/thumb/msid-53891743,width-748,height-499,resizemode=4,imgsize-152022/.jpg', category: 'first' },

// { id: 1, title: 'The Sky', img: 'https://upload.wikimedia.org/wikipedia/commons/c/c5/Best_Nature_Picture_of_the_day.jpg', category: 'second' },
//     { id: 2, title: "Natural", img: 'https://www.naturepl.com/siteowner/pages/pageimages/aboutmain/about-main.jpg', category: 'second' },
//     { id: 3, title: 'Night', img: 'https://store.bandccamera.com/cdn/shop/articles/how-to-take-a-picture-of-the-moon-9-steps-116718.jpg?v=1659674945&width=1024', category: 'second' },  

// { id: 1, title: 'The Animal', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRlDLdxey6GHFVf3TWMvYupgkFHBGFWGf_6uw&s', category: 'third' },
//     { id: 2, title: "Somethimg", img: 'https://i.pinimg.com/originals/8f/2b/38/8f2b3863c034ee1991c5d24d6c08c77c.jpg', category: 'third' },
//     { id: 3, title: 'The Moon', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRc9vISTnhEbZgYtVJPwqtwi9GF30qPKSlx6g&s', category: 'third' },  




// ];

//   return (
//     <section className="project-section">
//       <div className="container">
//         <h2>Projects</h2>
//         <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry...</p>
       
//         <div className="tab-container">
//           <button
//             className={activeTab === 'first' ? 'tab-btn active' : 'tab-btn'}
//             onClick={() => setActiveTab('first')}
//           >
//             Tab 1
//           </button>
//           <button
//             className={activeTab === 'second' ? 'tab-btn active' : 'tab-btn'}
//             onClick={() => setActiveTab('second')}
//           >
//             Tab 2
//           </button>
//           <button
//             className={activeTab === 'third' ? 'tab-btn active' : 'tab-btn'}
//             onClick={() => setActiveTab('third')}
//           >
//             Tab 3
//           </button>
//         </div>

//         <div className="projects-grid">
//           {projectsData.filter(p => p.category === activeTab).map((project) => (
//             <div key={project.id} className="project-card">
//               <img src={project.img} alt={project.title} />
//               <div className="overlay">
//                 <h4>{project.title}</h4>
//                 <span>Design & Development</span>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Projects;

// import Tab from 'react-bootstrap/Tab';
// import Tabs from 'react-bootstrap/Tabs';

// function JustifiedExample() {
//   return (
//     <Tabs
//       defaultActiveKey="profile"
//       id="justify-tab-example"
//       className="mb-3"
//       justify
//     >
//       <Tab eventKey="home" title="Tab 1">
//         Tab content for Home
//       </Tab>
//       <Tab eventKey="profile" title="Tab 2">
//         Tab content for Profile
//       </Tab>
//       <Tab eventKey="longer-tab" title="Tab 3">
//         Tab content for Loooonger Tab
//       </Tab>
//     </Tabs>
//   );
// }

// export default JustifiedExample;

import { Container, Row, Col, Tab, Nav } from "react-bootstrap"; 
import { ProjectCard } from "./Projecrcard"; 
import im1 from "../img/im1.jpg"; 
import im2 from "../img/im2.webp"; 
import im3 from "../img/img3.webp"; 
import img7 from "../img/img7.webp";
import img0 from "../img/img0.png";
import img13 from "../img/img13.png";
import colorSharp2 from "../img/im1.jpg"; 
import TrackVisibility from 'react-on-screen'; 

export const Projects = () => { 
 
  const projects = [ 
    { 
      title: "Business Startup", 
      description: "Design & Development", 
      imgUrl: im1, 
      
    }, 
    { 
      title: "Business Startup", 
      description: "Design & Development", 
      imgUrl: im2, 
    }, 
    { 
      title: "Business Startup", 
      description: "Design & Development", 
      imgUrl: im3, 
    }, 
      { 
      title: "Business Startup", 
      description: "Design & Development", 
      imgUrl: img7, 
    }, 
      { 
      title: "Business Startup", 
      description: "Design & Development", 
      imgUrl: img0, 
    }, 
      { 
      title: "Business Startup", 
      description: "Design & Development", 
      imgUrl: img13, 
    }, 
  ]; 
 
  return ( 
    <section className="project" id="projects"> 
      <Container> 
        <Row> 
          <Col size={12}> 
            <TrackVisibility> 
              {({ isVisible }) => 
              <div className={isVisible ? "animate__animated animate__fadeIn": ""}> 
                <h2>Projects</h2> 
                <p>Lorem Ipsum is simply dummy text of the printing and typesetting 
industry. Lorem Ipsum has been the industry's standard dummy text.</p> 
                <Tab.Container id="projects-tabs" defaultActiveKey="first"> 
                  <Nav variant="pills" className="nav-pills mb-5 justify-content
center align-items-center" id="pills-tab"> 
                    <Nav.Item> 
                      <Nav.Link eventKey="first">Tab 1</Nav.Link> 
                    </Nav.Item> 
                     <Nav.Item> 
                      <Nav.Link eventKey="second">Tab 2</Nav.Link> 
                    </Nav.Item> 
                    <Nav.Item> 
                      <Nav.Link eventKey="third">Tab 3</Nav.Link> 
                    </Nav.Item> 
                  </Nav> 
                  <Tab.Content id="slideInUp" className={isVisible ? 
"animate__animated animate__slideInUp" : ""}> 
                    <Tab.Pane eventKey="first"> 
                      <Row> 
                        { 
                          projects.map((project, index) => { 
                            return ( 
                              <ProjectCard 
                                key={index} 
                                {...project} 
                                /> 
                            ) 
                          }) 
                        } 
                      </Row> 
                    </Tab.Pane> 
                    <Tab.Pane eventKey="second"> 
                      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. 
Cumque quam, quod neque provident velit, rem explicabo excepturi id illo molestiae 
blanditiis.</p> 
                    </Tab.Pane> 
                    <Tab.Pane eventKey="third"> 
                      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. 
Cumque quam, quod neque provident velit, rem explicabo excepturi id illo molestiae 
blanditiis.</p> 
                    </Tab.Pane> 
                  </Tab.Content> 
                </Tab.Container> 
              </div>} 
            </TrackVisibility> 
          </Col> 
        </Row> 
      </Container> 
      <img className="background-image-right" src={colorSharp2}></img> 
    </section> 
  ) 
}
