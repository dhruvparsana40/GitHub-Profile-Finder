import { useState } from 'react'
import axios from 'axios'
import './Style.css'

function GithubProfileFinder() {
  const [data, setData] = useState({})
  const [profile, setProfile] = useState('')

  const sendData = () => {
    axios.get(`https://api.github.com/users/${profile}`)
    .then(res=>{
      console.log(res.data)
      setData(res.data)
    })
    .catch(err=>console.log(err))
  }

  return (<>
    <div className="profile-container">
      <input className='profile-name' type='text' placeholder='Enter Profile Name' onChange={(e)=>setProfile(e.target.value)}/>
      <input className='profile-btn' type='button' value='click' onClick={sendData}/>

      <h2>User Info</h2>

      <table className='profile-info'>
        <thead>
          <tr>
            <th>Image</th>
            <th>Login</th>
            <th>ID</th>
            <th>Name</th>
            <th>Company</th>
            <th>Location</th>
            <th>Bio</th>
            <th>Repositories</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><a href={data.html_url} target='_blank'><img className='profile-avatar' src={data.avatar_url} width={100}/></a></td>
            <td>{data.login}</td>
            <td>{data.id}</td>
            <td>{data.name}</td>
            <td>{data.company}</td>
            <td>{data.location}</td>
            <td>{data.bio}</td>
            <td>{data.public_repos}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </>);
}

export default GithubProfileFinder;
