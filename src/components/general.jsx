import useForm from '../useForm';

export default function General(props){
    const {oldState,setInfo}=props;
    const subjectArr=['fullname','email','phone'];
    const {data,handleChange,handleSubmit,handleEdit}=useForm(oldState,setInfo,subjectArr)

    return (<form onSubmit={handleSubmit}>
        <label htmlFor='fullname'>Fullname: 
            <input 
                id='fullname' 
                name='fullname' 
                type='text' 
                value={data.fullname}
                onChange={handleChange} 
                placeholder="e.g. Firstname Lastname"
            />
        </label>
        <label htmlFor='email'>Email: 
            <input 
                id='email' 
                name='email' 
                type='email'
                value={data.email}
                onChange={handleChange}   
                placeholder="e.g. example@gmail.com"
            />
        </label>
        <label htmlFor='phone'>Phone number:
            <input 
                id='phone' 
                name='phone' 
                type='tel' 
                value={data.phone} 
                onChange={handleChange} 
                placeholder="e.g. 0XXXXXXXXX" 
            />
        </label>
        <button type='button' onClick={handleEdit}>Edit</button>
        <button type='submit'>Submit</button>
    </form>)
}