import React, { useEffect, useRef, videoRef , useState, useMemo} from 'react';
import "./App.css";
import {createBrowserRouter, RouterProvider} from 'react-router-dom';
import Home from './components/Home';
import Products from './components/Products';
import About from './components/About';
import Navbar from './components/Navbar';
import ProductDetail from './components/ProductDetail';
import NotFound from './NotFound';

const App = () => {

  // Intro to useMemo
  const [count, setCount]= useState(0);
  const [dark, setDark] = useState(false);

  const expensiveCalculation= () => {
    console.log('Running expensive calculation...');
    let result = 0;
    for(let i =0; i<10000000; i++){
      result+=1;
    }
    // return result;
  }
  const memoizeCalculation = useMemo(()=>{
    console.log('Running expensive calculation');
    let result = 0;
    for(let i=0; i<1000000; i++){
      result+=1;
    }
    return result
  }, [count])

  return (
    <div style={{background:dark? '#333' : '#fff', color:dark? '#fff' : '#333'}}>
      <p>Result: {memoizeCalculation}</p>
      <button onClick={() => setCount(count+1)}>Count: {count}</button>
      <button onClick={() => setDark(!dark)}>Toggle Theme</button>

    </div>
  )



  // const [count, setCount] = useState(0);
  // const previouseCountRef = useRef(0);
  
  // // Update ref after render
  // useEffect(()=>{
  //   previouseCountRef.current=count;
  // }, [count]);

  // return (
  //   <div>
  //     <p>  Current: {count}</p>
  //     <p>Previous: {previouseCountRef.current}</p>
  //     <button onClick={() =>setCount(count+1)}>Increment</button>
  //   </div>
  // )


  // useRefe for mutable values(no re-render)
  // const [count, setCount] = useState(0);
  // const countRef=useRef(0);
  // const timerRef=useRef(null);

  // const startTimer = () =>{
  //   timerRef.current = setInterval(()=>{
  //     setCount(prev => prev+1);

  //     countRef.current+=1;

  //     console.log('State:', count +1);
  //     console.log('Ref:', countRef.current);
  //   }, 1000);
  // };

  // const stopTimer = () =>{
  //   clearInterval(timerRef.current);
  //   timerRef.current(null);
  // }

  // return (
  //   <div>
  //     <p>State Count: {count}</p>
  //     <p>Ref count: {countRef.current}</p>
  //     <button onCanPlay={startTimer}>Start</button>
  //     <button onCanPlay={startTimer}>Stop</button>
  //   </div>
  // )
  


  // 3. Video player controls
// function VideoPlayer() {
    // const videoRef = useRef(null);
    // const [isPlaying, setIsPlaying] = useState(false);

    // const togglePlay = () => {
    //     if (isPlaying) {
    //         videoRef.current.pause();
    //     } else {
    //         videoRef.current.play();
    //     }
    //     setIsPlaying(!isPlaying);
    // };

    // return (
    //     <div>
    //         <video ref={videoRef} width="400">
    //             <source src="video.mp4" type="video/mp4" />
    //         </video>
    //         <button onClick={togglePlay}>
    //             {isPlaying ? '⏸️ Pause' : '▶️ Play'}
    //         </button>
    //     </div>
    // );

  // 2. Scroll to element
// function ScrollToElement() {
    // const targetRef = useRef(null);

    // const scrollToTarget = () => {
    //     targetRef.current.scrollIntoView({ 
    //         behavior: 'smooth', 
    //         block: 'start' 
    //     });
    // };

    // return (
    //     <>
    //         <button onClick={scrollToTarget}>Scroll to Bottom</button>
    //         <div style={{ height: '100vh' }}>Content above</div>
    //         <div ref={targetRef} style={{ padding: '20px', background: 'yellow' }}>
    //             Target Element
    //         </div>
    //     </>
    // );

    // 1. Measuring element dimensions
  // function MeasureComponent() {
    // const divRef = useRef(null);
    // const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

    // useEffect(() => {
    //     if (divRef.current) {
    //         const rect = divRef.current.getBoundingClientRect();
    //         setDimensions({
    //             width: rect.width,
    //             height: rect.height
    //         });
    //     }
    // }, []);

    // return (
    //     <div ref={divRef} style={{ padding: '20px', background: '#f0f0f0' }}>
    //         <p>Width: {dimensions.width}px</p>
    //         <p>Height: {dimensions.height}px</p>
    //     </div>
    // );
// }


  // This is more to understand useRef() hook
  // const data = useRef(null);

  // useEffect(()=>{
  //   data.current.focus();
  // },[])

  // const submitHandler = e =>{
  //   e.preventDefault();
  //   data.current.value=data+" guru";
  //   console.log(data.current.value);
  // }

  // return (
  //   <div>
  //     <center>
  //       <form onSubmit={submitHandler}>
  //         <input ref={data} type="text" placeholder='Enter your name' />
  //         <input type="submit" />
  //       </form>
  //     </center>
  //   </div>
  // )


  // const router = createBrowserRouter([
  //   {
  //     path:'/',
  //     element:
  //     <div>
  //       <Navbar/>
  //       <Home/>
  //     </div>
  //   },
  //   {
  //     path:'/products',
  //     element:
  //     <div>
  //       <Navbar/>
  //       <Products/>
  //     </div>
  //   },
  //   {
  //     path:'/products/:id',
  //     element:
  //     <div>
  //       <Navbar/>
  //       <ProductDetail/>
  //     </div>
  //   },
  //   {
  //     path:'/about',
  //     element:
  //     <div>
  //       <Navbar/>
  //       <About/>
  //     </div>
  //   },
  //   {
  //     path:'*',
  //     element:
  //     <div>
  //       <Navbar/>
  //       <NotFound/>
  //     </div>

  //   }
  // ]);
  // return (
  //   <div>
  //     <RouterProvider router={router}/>
  //   </div>
  // )
}

export default App;
