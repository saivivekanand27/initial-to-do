import * as readline from "readline";


const rl = readline.createInterface({
    input:process.stdin,
    output:process.stdout
})

const todos = [];

const showMenu = () => {
      console.log("\n1:Add a task");
      console.log("2:View tasks");
      console.log("3:Exit");
      rl.question("Choose an option: ", handleInput)
}

const handleInput = (option) => {
    option = Number(option); // ⭐ FIX

    if(option === 1){
        rl.question("Enter the task: ", (task) => {
            todos.push(task);
            console.log("Task added:", task);
            showMenu();
        });
    }
    else if(option === 2){
        console.log("\nYour todos are");
        todos.forEach((task,index) => {
            console.log(`${index+1}. ${task}`);
        });
        showMenu();
    }
    else if(option === 3){
        console.log("GoodBye!!");
        rl.close();
    }
    else{
        console.log("Invalid option, Try again");
        showMenu();
    }
}


showMenu();

