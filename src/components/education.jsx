import useForm from '../useForm';

export default function Education(props){
    const {oldState,setInfo}=props;
    const subjectArr=['school','title','school_period'];
    const {data,handleChange,handleSubmit,handleEdit}=useForm(oldState,setInfo,subjectArr)

    return (<form onSubmit={handleSubmit}>
        <label htmlFor='school'>School: 
            <input 
                id='school' 
                name='school' 
                type='text' 
                value={data.school}
                onChange={handleChange} 
                placeholder="e.g. ABC School"
            />
        </label>
        <label htmlFor='title'>Title: 
            <input 
                id='title' 
                name='title' 
                type='text'
                value={data.title}
                onChange={handleChange}   
                placeholder="e.g. Data Engineer"
            />
        </label>
        <label htmlFor='school_period'>Period:
            <input 
                id='school_period' 
                name='school_period' 
                type='text' 
                value={data.school_period} 
                onChange={handleChange} 
                placeholder="e.g. from dd/mm/yyyy to dd/mm/yyyy" 
            />
        </label>
        <button type='button' onClick={handleEdit}>Edit</button>
        <button type='submit'>Submit</button>
    </form>)
}