import Backend from "./components/back";
import Frontend from "./components/front";
import Card from "./components/card";

const App = () =>{

  return(
    <div>
    <Card>
    <Backend 
    tempo="150h" 
    professor="Thiago"
    />
    </Card>
    
    <Card>
    <Frontend
    tempo="120h"
    professor= "Thiago"
    />
    </Card>
    </div>
  ) 
}

export default App