import React ,{useEffect,useState} from 'react';
import ReactDOM from 'react-dom/client';
import './App.css'
function Cards(props)
{
    return(
         <img src={props.src} alt={props.title} className='Images'/>
    )
}
function App()
{
    const [Search_Data,Set_Search_Data] = useState("nature");
    const [Pics , SetPics] = useState([]);
    useEffect(()=>{
        async function GetData()
        {
         let Api_Data = await fetch(`https://api.pexels.com/v1/search?query=${Search_Data}&per_page=100`,{
                headers:{
                    Authorization: 'GdO3EdTALhTOPMHsL28lKy3r8vFx1iub8UpTtgeqBHQJmCX1A4SoYgqC'
            }})
        let ResultedArray = await Api_Data.json();
            SetPics(ResultedArray.photos);
        }
        GetData();
    },[Search_Data])
    let arr = Pics.map((pic)=>{
        return <Cards key={pic.id} src={pic.src.landscape}/>
    })
    return(
        <>
        <div className='Navigation'>
            <h1 style={{padding:"2.5%"}}>Image Gallery</h1>
            <div style={{display:"flex"}}>
            <button id='Search_Button' onClick={()=>{
                let Str = document.getElementById("Search_Input").value
                if(Str.length===0)
                    Str="nature"
                Set_Search_Data(Str)
            }}>Search</button>
            <input type="text" id='Search_Input' style={{padding:"2%"}}/>
            </div>
        </div >
        <div className='Gallery'>
        {arr.length>1?arr:<h1 style={{color:"red"}}>No search results found</h1>}
        </div>
        </>
    )
}
let root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />)