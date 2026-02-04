function SettingsModal({ onClose, data, setData, reset}) {
 
  return (
    <div className="backdrop" onClick={onClose}>
      <div
        className="modal"
        onClick={(e) => e.stopPropagation()}
      >
        <h2>Settings</h2>

        <form>
          <div className="row">
             <label>
            Pomodoro
            <input type="number" onChange={(e) => {
              
              setData(prev => ({
                ...prev,
               "pomodoro": Number(e.target.value)
                
              }))

              localStorage.setItem("settings", data);
            } } min="1" max="120" value={data.pomodoro} />
            </label>
           <label>
            Short Break
            <input  type="number" onChange={(e) => {
              setData(prev => ({
                ...prev,
               "short": Number(e.target.value)
              }))
            } } min="1" max="120" defaultValue={data.short}/>
          </label>
           <label>
            Long Break
            <input type="number" onChange={(e) => {
              setData(prev => ({
                ...prev,
               "long": Number(e.target.value)
              }))
            } } min="1" max="120" defaultValue={data.long}/>
          </label>
          </div>
         
          <div className="row">
          <button type="button" onClick={() => {
               onClose();
               reset();
          }}>Save</button>
          <button type="button" onClick={onClose}>
            Cancel
          </button>
          </div>
         
        </form>
      </div>
    </div>
  );
}

export default SettingsModal;
