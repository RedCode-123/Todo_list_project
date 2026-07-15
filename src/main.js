"use strict";
import "./style.css";
import 'core-js/stable'
import 'regenerator-runtime/runtime'
export let projectTasks = [];
import {FormViewer} from './formviewer.js';

let currentProject; // Is an instace of Project
let projects =[];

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
    constructor() {
        // TODO Construir la lista de los projectos #projectSelect;
        this.#projectsSelect.innerHTML = projects.map((project, index) => {
            return `
                <option value="${project.id}">${project.name}</option>
                `;

        } ).join("");

        this.#projectsSelect.addEventListener("change", ()=> {
            this.renderTasks(this.#projectsSelect.value);
        }

                                             )
        this.renderTasks();
    }
        renderTasks(value=0) {
            // console.log(projects[value])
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

        }

    }


// Test Data ----------------------------------------------------

let item1 = new ChecklistItem("1 create project folder", true)
let item2 = new ChecklistItem("2 create html file")
let item3 = new ChecklistItem("3 create css file", true)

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
    title: "Tarea 2",
    description: "smdmsdlmdflmsdlmf",
    dueDate: "2030-05-03",
    priority: "low",
    note: "kldsmñlmfñldsff",
    checklist:[item1]
}

let task1 = new Task(taskData1);
let task11 = new Task(taskData11);
let task2 = new Task(taskData2);
let logger = new CustomLogger();
// task1.deleteChecklistTask(1);
logger.log(task1);
let formViewer = new FormViewer;
let defaultProject1 = new Project("Welcome", 0);
let defaultProject2 = new Project("Example", 1);
projects =[defaultProject1, defaultProject2];
projects[0].addTaskToList(task1);
projects[0].addTaskToList(task11);
projects[1].addTaskToList(task2);
// Al iniciar el proyecto actual es el primero de la lista
currentProject = projects[0];
// console.log(projects);


/////////////////////////////////////
// formViewer.showCreateTask();
// formViewer.showEditTask(task1);
// formViewer.showTask(task1);
// ---------------------------------------------------------------

export let mainView = new MainView();
