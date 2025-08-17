

//create element 
const element= React.createElement('h1',{id:"first",className:"Rahul",style:{backgroundColor:"blue",fontSize:"30px",color:"pink"}},"hello coder army");
const element2= React.createElement('h2',{id:"second",className:"Rahul",style:{backgroundColor:"black",fontSize:"30px",color:"pink"}},"maja aaya muje");


const div1=React.createElement('div',{},[element,element2])


//Dom mainpulation
// ReactDOM.render(element,document.getElementById('root'))//React.render is not working in the React 18

const Reactroot =  ReactDOM.createRoot(document.getElementById('root'));

// Reactroot.render(element);
// Reactroot.render(element2);//react render priveuse element sab ko delete kar dega tab new element ko insert kare ga;
//or
Reactroot.render(div1)





