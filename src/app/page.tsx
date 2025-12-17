import React from 'react'

const page = () => {
  return (
    <div>
      <figure className="md:flex bg-slate-100 rounded-xl p-8 md:p-0 dark:bg-slate-800">
  <img className="w-24 h-24 md:w-48 md:h-auto md:rounded-none rounded-full mx-auto" src="/tehreem.jpeg" alt="" width="384" height="512"/>
  <div className="pt-6 md:p-8 text-center md:text-left space-y-4">
    <blockquote>
      <p className="text-lg font-medium">
        “Quaid-e-Azam Muhammad Ali Jinnah, the "Great Leader," was the visionary founder of Pakistan, a brilliant lawyer, and statesman who led the All-India Muslim League to achieve a separate homeland for Muslims in British India, becoming Pakistan's first Governor-General after its creation in 1947. Born in Karachi in 1876, he championed Muslim rights through determined political struggle, emphasizing "Unity, Faith, Discipline" for the new nation, and is revered for his integrity, leadership, and unwavering commitment to a democratic Pakistan with justice and equality for all citizens, passing away in 1948. .”
      </p>
    </blockquote>
    <figcaption className="font-medium">
      <div className="text-sky-500 dark:text-sky-400">
        Tehreem Ashraf
      </div>
      <div className="text-slate-700 dark:text-slate-500">
        Staff Engineer, openAI,PAIB
      </div>
    </figcaption>
  </div>
</figure>
    </div>
  )
}

export default page
