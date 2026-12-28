import { ref } from 'vue'



export default function useGetProjects(){
    let projects = ref(localStorage.getItem('todoProjects'));
    console.log(projects)

    if(!projects){
        projects.value = [];
    }else{
        projects.value = JSON.parse(projects.value)
    }
    // console.log(projects)
    return { projects };
}
