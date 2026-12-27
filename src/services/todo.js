const service = {
	// getDefaultProject() {
    //      return {
    //         id: Date.now().toString(16) +"_"+ Math.ceil(Math.random()*1000).toString(16),
    //         name: "",
    //     }
    // },
    getDefault() {//
        return {
            id: Date.now().toString(16) +"_"+ Math.ceil(Math.random()*1000).toString(16),
            text: "",
            status: "not_started"
        }
    },
    getStatusList() {
        return [
            { id: "not_started", label: "Not started" },
            { id: "in_progress", label: "In progress" },
            { id: "completed", label: "Completed" }
        ]
    },
    validateTodo(item){
        return item.text.length>0;
    },
    makeCopy(item){
        console.log(item)
        return JSON.parse(JSON.stringify(item))
    },
    toggleStatus(status){
        switch(status){
            case "not_started":
                return "in_progress"
            case "in_progress":
                return "completed"
            case "completed":
                return "not_started"
        }
    },
    createProject(name){
        let projects = service.loadProjects();
        const id = projects.length ? projects.length + 1 : 1;
        const newProject = {
            name: name.value,
            id,
            projectTodoList: []
        };
        console.log(newProject)
        console.log(JSON.stringify(newProject))
        projects = [...projects];
        projects.push(newProject);
        service.saveProjects(projects);
    },
    saveProjects(projects){
        localStorage.setItem('todoProjects', JSON.stringify(projects));
    },
    loadProjects(){
        let projects = localStorage.getItem('todoProjects');
        console.log(projects)

        if(!projects){
            projects = [];
        }else{
            projects = JSON.parse(projects)
        }
        console.log(projects)
        return projects;
    }
}
export default service;