"use strict";
import "./style.css";
import 'core-js/stable'
import 'regenerator-runtime/runtime'
export let projectTasks = [];
import {FormViewer} from './formviewer.js';

// let currentProject; // Is an instace of Project
let projects =[];

export function saveProjects() {
    let localProjects = JSON.parse(localStorage.getItem("localProjectList")) ;
    console.log(localProjects);
    if(localProjects) {
        projects = localProjects;
    } else {
        localStorage.setItem("localProjectList", JSON.stringify(projects));
    }
}

export function todayDate() {
    const todayDate = new Date();
    let year = todayDate.getFullYear();
    let month = (todayDate.getMonth()+1)<10
                ? `0${todayDate.getMonth()+1}`
                : todayDate.getMonth()+1;
    let day = todayDate.getDate();
    return `${year}-${month}-${day}`;
}

class Project {
    #taskList =[];
    constructor(name, id) {
        this.name = name;
        this.id = id;
        // this.taskList =[];
    }
    addTaskToList(obj) {
        if (obj instanceof Task) {
            this.#taskList.push(obj);
        }
    }
    get taskList() {
        return this.#taskList;
    }
    set taskList(list) {
        this.#taskList = list;
    }
    deleteTask(index) {
        let remove = this.#taskList.splice(index, 1);
        return remove;
    }
}


class CustomLogger {
// <<CustomLogger>>
    log(obj) {
        let isItem = obj instanceof Task;
        if (isItem) {
            console.table({
                id: obj.id,
                title: obj.title,
                description: obj.description,
                dueDate: obj.dueDate,
                priority: obj.priority,
                note: obj.note,
                checklist: obj.checklist.toString()
            });
        }
    }
}

export class ChecklistItem {
    // <<ChecklistItem>>
    constructor(text, done=false) {
        this.text = text;
        this.done = done;
    }
}

export class Task {
// <<Task>>
    constructor({
        projectId,
        id,
        title,
        description,
        dueDate, // FECHA de vencimiento
        priority, // high, medium, low
        note,
        checklist // Lista de instancias de ChecklistItem
    }) {
        this.projectId = projectId;
        this.id = id;
        this.title = title;
        this.description = description;
        this.dueDate = dueDate;
        this.priority = priority;
        this.note = note;
        this.checklist = checklist;
    }
    deleteChecklistItem(index){
    // <<deleteChecklistItem>>
        let remove = this.checklist.splice(index, 1);
        return remove;
    }
}


class MainView {
    #projectsSelect = document.querySelector(".project-name");
    #taskList = document.querySelector(".task-list");
    #newProjectBtn = document.querySelector(".new-project-btn");

    #dialogProject = document.querySelector(".dialog-project");
    #closeBtnNewProject = document.querySelector(".dialog-project .close-btn");
    #cancelBtnNewProject = document.querySelector(".dialog-project .cancel-btn");
    #textNewProject =  document.querySelector(".dialog-project .title");
    #createBtnNewProject = document.querySelector(".dialog-project .create-btn");
    constructor() {
            this.renderProjects();

            this.#projectsSelect.addEventListener("change", ()=> {
                this.renderTasks(this.#projectsSelect.value);
            })

        this.#newProjectBtn.addEventListener("click", () =>{
            // let newProj = prompt("Project's Name:");
            // console.log(newProj);
            this.#closeBtnNewProject.onclick =() => {
                this.#dialogProject.close();
            }
            this.#cancelBtnNewProject.onclick =() => {
                this.#dialogProject.close();
            }

            // textNewProject.addEventListener("keydown", this.#createNewProject)
            this.#textNewProject.addEventListener("keydown", (e) => {
                if (e.key === "Enter") {
                    e.preventDefault();
                    this.#createNewProject()
                }
            });



            this.#createBtnNewProject.onclick =() => {
                this.#createNewProject();
            }

            this.#dialogProject.showModal();
            this.#textNewProject.focus();


        })

    }
        renderTasks(value=0) {
            // console.log(projects[value])
            this.#taskList.innerHTML= "";
            this.#taskList.innerHTML = projects[value].taskList.map((task) => {
                return `
                        <li>
                            <div class="task-info">
                                <span>${task.priority}</span>
                                <span>${task.dueDate}</span>
                                <span>${task.title}</span>
                            </div>
                            <div class="task-menu">
                                <button class="task-menu-show-btn-${value}">
                                    Show
                                </button>
                                <button class="task-menu-edit-btn-${value}">
                                    Edit
                                </button>
                                <button class="task-menu-delete-btn-${value}">
                                    Delete
                                </button>

                            </div>
                        </li>
                `;
            }).join("");

            let taskShowBtns = document.querySelectorAll("button[class^='task-menu-show-btn-']" )
            taskShowBtns.forEach((btn, idx) => {
                btn.addEventListener("click", () => {
                    let currentTask = projects[value].taskList[idx];
                    projectTasks = projects[value].taskList;
                    formViewer.showTask(currentTask);
                    projects[value].taskList = projectTasks;

                })
            });

            let taskEditBtns = document.querySelectorAll("button[class^='task-menu-edit-btn-']" )
            taskEditBtns.forEach((btn, idx) => {
                btn.addEventListener("click", () => {
                    let currentTask = projects[value].taskList[idx];
                    projectTasks = projects[value].taskList;
                    formViewer.showEditTask(currentTask);
                    projects[value].taskList = projectTasks;

                })
            });


            let taskDeleteBtn = document.querySelectorAll("button[class^='task-menu-delete-btn-']");
            taskDeleteBtn.forEach((btn, idx) => {
                btn.addEventListener("click", () => {
                    projects[value].deleteTask(idx);
                    this.renderTasks(value)
                })
            });

            let newTaskBtn = document.querySelector(".new-task-btn");
            newTaskBtn.onclick = () => {
                projectTasks = projects[value].taskList;
                formViewer.showCreateTask(value);
                projects[value].taskList = projectTasks;
            };

        }

    renderProjects() {
        this.#projectsSelect.innerHTML = projects.map((project, index) => {
            return `
                <option value="${project.id}">${project.name}</option>
                `;

        } ).join("");
    };


    #createNewProject() {
        let newProject = new Project(this.#textNewProject.value, projects.length);
        projects.push(newProject);
        this.renderProjects();
        this.renderTasks(newProject.id);
        let selected = document.querySelector(`.project-name>option[value='${newProject.id}']`);
        selected.selected = true;
        this.#textNewProject.value = "";
                this.#dialogProject.close();
    }

    }


// Test Data ----------------------------------------------------

let item1 = new ChecklistItem("1 create project folder", true)
let item2 = new ChecklistItem("2 create html file")
let item3 = new ChecklistItem("3 create css file", true)
let item4 = new ChecklistItem("4 upload to Github", true)

let taskData1 = {
    projectId:"0",
    id: "0",
    title: "Finish the JavaScript proyect",
    description: "In this project I used all my knowledge about HTML, CSS and JavaScript",
    dueDate: "2026-05-01",
    priority: "high",
    note: "Curabitur lacinia pulvinar nibh.sdfsdfdsf dsfsf",
    checklist:[ item1, item2, item3]
}
let taskData11 = {
    projectId:"0",
    id: "1",
    title: "House cleaning",
    description: "House need to be clean",
    dueDate: "2026-07-02",
    priority: "medium",
    note: "Clean Everithing",
    checklist:[ item1, item2, item3]
}
let taskData2 = {
    projectId:"1",
    id: "0",
    title: "Task 2",
    description: "This is a Test description",
    dueDate: "2030-05-03",
    priority: "low",
    note: "This is a test Note",
    checklist:[item4]
}

let task1 = new Task(taskData1);
let task11 = new Task(taskData11);
let task2 = new Task(taskData2);
// let logger = new CustomLogger();
// task1.deleteChecklistTask(1);
// logger.log(task1);
let formViewer = new FormViewer;
let defaultProject1 = new Project("Welcome", 0);
let defaultProject2 = new Project("Example", 1);
projects =[defaultProject1, defaultProject2];
projects[0].addTaskToList(task1);
projects[0].addTaskToList(task11);
projects[1].addTaskToList(task2);
// Al iniciar el proyecto actual es el primero de la lista
// currentProject = projects[0];
// console.log(projects);


/////////////////////////////////////
// formViewer.showCreateTask();
// formViewer.showEditTask(task1);
// formViewer.showTask(task1);
// ---------------------------------------------------------------

export let mainView = new MainView();
mainView.renderTasks();
