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
    addTodo(item, id){
        console.log(id)
        let projects = service.loadProjects();
        const needProject = projects.find(proj => proj.id === Number(id) );
        const index = service.getProjectIndex(needProject.id, projects);
        
        projects[index].projectTodoList.push(item);
        service.saveProjects(projects);
        // console.log(index)
    },
    // loadProjects(){
    //     let todos = localStorage.getItem('todos');
    //     console.log(todos)

    //     if(!todos){
    //         todos = [];
    //     }else{
    //         todos = JSON.parse(todos)
    //     }
    //     console.log(todos)
    //     return todos;
    // },
    createProject(name){
        let projects = service.loadProjects();
        const id = projects.length ? projects.length + 1 : 1;
        const newProject = {
            name: name.value,
            id,
            projectTodoList: []
        };

        projects = [...projects];
        projects.push(newProject);
        service.saveProjects(projects);
    },
    saveProjects(projects){
        localStorage.setItem('todoProjects', JSON.stringify(projects));
    },
    removeProject(id){
        let projects = service.loadProjects();
        console.log(projects)
        projects.splice(service.getProjectIndex(id, projects), 1);
        service.saveProjects(projects);
    },
    getProjectIndex(id, arr) {
	    let index = arr.findIndex(it => {
	        return id == it.id
	    })
	    if (index == -1) {
	        return false
	    } else {
	        return index
	    }
	},
    loadProjects(){
        let projects = localStorage.getItem('todoProjects');
        // console.log(projects)

        if(!projects){
            projects = [];
        }else{
            projects = JSON.parse(projects)
        }
        // console.log(projects)
        return projects;
    }
}
export default service;