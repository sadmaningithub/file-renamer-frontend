import { useState } from "react";

function App() {

  const [file, setFile] = useState(null)

  const handleChange = (e) =>{
    console.log(e.target.files[0]);
    setFile(e.target.files[0])
  }

  const handleSubmit = async (e) =>{
    e.preventDefault()
    const formData = new FormData();
    // console.log(e.target.files[0]);
    formData.append('image', file)
    // formData.append('name', file)

    const res = await fetch('http://localhost:5000/upload', {
      method: 'POST',
      body: formData
    });
    const data = await res.json();
    console.log(data);
    
  }

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input onChange={handleChange} type="file" className="file-input" />
        <input className="btn" type="submit" value="Submit" />
      </form>
    </div>
  )
}

export default App
