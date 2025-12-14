import { useState } from "react";

export default function Password() {
    // password types
    const upperLetters = ['Q','W','E','R','T','Y','U','I','O','P','A','S','D','F','G','H','J','K','L','Z','X','C','V','B','N','M']
    const lowerLetters = ['q','w','e','r','t','y','u','i','o','p','a','s','d','f','g','h','j','k','l','z','x','c','v','b','n','m']
    const numbers = [1,2,3,4,5,6,7,8,9,0]
    const symbols = ['!', '@', '#', '$', '%', '^', '&', '+', '?', '=']
    const types = {
            upper: upperLetters,
            lower: lowerLetters,
            number: numbers,
            symbol: symbols
        }

    // password 
    const [password, setPassword] = useState([])
    // if is generated state
    const [isGenerated, setIsgenerated] = useState(false)
    // copy state
    const [copied, setCopied] = useState(false)
    // Range value
    const [value, setValue] = useState(0)
    // level state
    const [level, setLevel] = useState(['col','col','col','col'])
    // level toggle 
    const [name, setName] = useState('')

    // Toggle components
    const strengthBar = level.map(
        item => <div className={item}></div>
    )

    // filtering the options of password
    function filterPassword(formData) {
        const range = formData.get('range')
        const options = formData.getAll('checkbox')

        if (options.length > 0 && range > 0) {
            determinePasswordType(options)
            strengthlevel(options.length)
        } 
    }

    // Determine the type
    function determinePasswordType(options) {
        let charList = []

        options.forEach(key =>{
            const char = types[key]
            charList = [...charList, ...char]
        })

        // generate password
        generatePassword(charList)
    }

    // generate the password from type array
    function generatePassword(charList) {

        let str = ''
        for (let i=0; i<value; i++) {
            const randomIndex = Math.floor(Math.random() * charList.length)
            str += charList[randomIndex]
        }
        setPassword(str)
        // update the state for password
        setIsgenerated(true)
    }

    // Determine the strength of password
    function strengthlevel(passwordTypes) {
        if (passwordTypes === 4) {
            setLevel(['strong', 'strong', 'strong', 'strong'])
            setName('strong')
        } 
        else if (passwordTypes === 3) {
            setLevel(['medium', 'medium', 'medium', 'col'])
            setName('medium')
        }
        else if (passwordTypes === 2) {
            setLevel(['weak', 'weak', 'col', 'col'])
            setName('weak')
        } else {
            setLevel(['too-weak', 'col', 'col', 'col'])
            setName('too weak')
        }
    }
    // Handle copy
    function handleCopy() {
        if (!password || password.length === 0) return;
        navigator.clipboard.writeText(password);
        
        setCopied(true);
        setTimeout(() => {
            setCopied(false);
        }, 2000);
    }


    return (
        <section className="px-2">
            {/* container */}
            <div className="max-w-mobileContent sm:min-w-tabletContent mx-auto">
                <h1 className="mb-8 text-center text-[#817D92] text-str">Password Generator</h1>
                {/* content */}

                {/* password render field */}
                <div className="mb-5 p-[16px] sm:px-[32px] bg-cardBg flex justify-between items-center gap-4">

                    {isGenerated ? <h2 className="text-password">{password}</h2> : <h2 className="opacity-30 text-password">Good morning (◉３◉)</h2>}

                    <button onClick={handleCopy} className="flex items-center gap-3 cursor-pointer" >
                        {copied ? <p className="text-Green">COPIED</p> : ''}
                        {copied ? <img src="/images/icon-copy-white.svg" alt="copy successfully"/> : <img src="/images/icon-copy-green.svg" alt="copy icon"/>}
                    </button>
                </div>

                {/* control panel form*/}
                <form action={filterPassword} className="space bg-cardBg flex flex-col gap-7">
                    {/* Range field */}
                    <label htmlFor="numberRange" className="flex justify-between items-center">
                        <p>Character Length</p> 
                        <h2 className="text-Green text-str">{value}</h2> 
                    </label>
                    <input className="slider" id="numberRange" type="range" name="range" min="0" max="20" value={value} onChange={(e) => {setValue(e.currentTarget.value)}}/>

                    {/* Checkbox field */}
                    <div className="checkbox-field">
                        <label className="relative flex items-center gap-3">
                            <input type="checkbox" value='upper' name="checkbox" className="checkbox peer"/>
                             Include Uppercase Letters
                             <svg className="absolute translate-x-1/3 translate-y-1/5 w-3.5 h-3.5 pointer-events-none opacity-0 peer-checked:opacity-100 transition-opacity duration-200" 
                             width="14" height="12" xmlns="http://www.w3.org/2000/svg"><path stroke="#18171F" stroke-width="3" fill="none" d="M1 5.607 4.393 9l8-8"/></svg>
                        </label>
                        <label className="relative flex items-center gap-3">
                            <input type="checkbox" value='lower' name="checkbox" className="checkbox peer"/>
                             Include Lowercase Letters
                             <svg className="absolute translate-x-1/3 translate-y-1/5 w-3.5 h-3.5 pointer-events-none opacity-0 peer-checked:opacity-100 transition-opacity duration-200" 
                             width="14" height="12" xmlns="http://www.w3.org/2000/svg"><path stroke="#18171F" stroke-width="3" fill="none" d="M1 5.607 4.393 9l8-8"/></svg>
                        </label>
                        <label className="relative flex items-center gap-3">
                            <input type="checkbox" value='number' name="checkbox" className="checkbox peer"/>
                             Include Numbers
                             <svg className="absolute translate-x-1/3 translate-y-1/5 w-3.5 h-3.5 pointer-events-none opacity-0 peer-checked:opacity-100 transition-opacity duration-200" 
                             width="14" height="12" xmlns="http://www.w3.org/2000/svg"><path stroke="#18171F" stroke-width="3" fill="none" d="M1 5.607 4.393 9l8-8"/></svg>
                        </label>
                        <label className="relative flex items-center gap-3">
                            <input type="checkbox" value='symbol' name="checkbox" className="checkbox peer"/>
                             Include Symbols
                             <svg className="absolute translate-x-1/3 translate-y-1/5 w-3.5 h-3.5 pointer-events-none opacity-0 peer-checked:opacity-100 transition-opacity duration-200" 
                             width="14" height="12" xmlns="http://www.w3.org/2000/svg"><path stroke="#18171F" stroke-width="3" fill="none" d="M1 5.607 4.393 9l8-8"/></svg>
                        </label>
                    </div>

                    {/* strength level */}
                    <div className="str-bar">
                        <h3 className="uppercase text-body sm:text-strText">Strength</h3>
                        <div className="flex items-center gap-2">
                            <h3 className="uppercase mr-2 text-text font-bold text-body sm:text-str">{name}</h3>
                            {strengthBar}
                        </div>
                    </div>

                    {/* Button */}
                    <button className="primary-btn hover:text-Green transition-colors duration-300" >GENERATE 
                        <svg width="12" height="12" xmlns="http://www.w3.org/2000/svg"><path fill="currentColor" d="m5.106 12 6-6-6-6-1.265 1.265 3.841 3.84H.001v1.79h7.681l-3.841 3.84z"/></svg>
                    </button>
                </form>
                
            </div>
        </section>
    )
}


