import Header from "./components/Header"
import Input from "./components/Input"
import List from "./components/List"
import TodoContextProvider from "./context/TodoContext"



function App() {


  return (
    <>

      <TodoContextProvider>

        <div className=" w-full min-h-[100vh] flex flex-col items-center justify-center ">
          <div className=" bg-blue-200 w-[60%] rounded-lg p-4 flex flex-col items-center justify-center gap-3 ">

            <Header />
            <Input />
            <List/>

          </div>
        </div>


      </TodoContextProvider>

    </>
  )
}

export default App
