import useForm from '../useForm';

export default function Work(props){
    const {oldState,setInfo}=props;
    const subjectArr=['company','position','working_period','responsibility'];
    const {data,handleChange,handleSubmit,handleEdit}=useForm(oldState,setInfo,subjectArr)

    return (<form onSubmit={handleSubmit}>
        <label htmlFor='company'>Company: 
            <input 
                id='company' 
                name='company' 
                type='text' 
                value={data.company}
                onChange={handleChange} 
                placeholder="e.g. ABC company"
            />
        </label>
        <label htmlFor='position'>position: 
            <input 
                id='position' 
                name='position' 
                type='text'
                value={data.position}
                onChange={handleChange}   
                placeholder="e.g. Manager"
            />
        </label>
        <label htmlFor='responsibility'>responsibility:
            <input 
                id='responsibility' 
                name='responsibility' 
                type='text' 
                value={data.responsibility} 
                onChange={handleChange} 
                placeholder="e.g. debugging" 
            />
        </label>
        <label htmlFor='working_period'>Period:
            <input 
                id='working_period' 
                name='working_period' 
                type='text' 
                value={data.working_period} 
                onChange={handleChange} 
                placeholder="e.g. from dd/mm/yyyy to dd/mm/yyyy" 
            />
        </label>
        <button type='button' onClick={handleEdit}>Edit</button>
        <button type='submit'>Submit</button>
    </form>)
}