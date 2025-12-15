import { motion } from "framer-motion";

// const MachineLearningPipeline = () => {
//   return (
//     <div className="p-3 flex flex-col items-center justify-center">
//       <div className="w-full max-w-7xl">
//         {/* <h1 className="text-3xl font-bold text-center mb-12 text-gray-800">
//           Machine Learning Pipeline
//         </h1> */}

//         <div className="relative">
//           {/* Main horizontal pipeline line */}
//           {/* <div className="absolute left-0 right-0 top-1/2 h-1 bg-blue-500 -translate-y-1/2"></div> */}

//           {/* Step 1: Data Preparation */}
//           <motion.div
//                 initial={{ opacity: 0, scale: 0.8 }}
//                 whileInView={{ opacity: 1, scale: 1 }}
//                 transition={{ duration: 0.5, delay: 0.1 }}
//               >
//                     <div className="relative mb-5">
//                         <div className="flex items-center">
//                         <div className="w-1/2">
//                             <div className="bg rounded-lg shadow-lg p-6 border-l-4 border-blue-500">
//                             <h3 className="text-xl font-semibold text-gray-200 mb-2">Data Preparation</h3>
//                             <p className="text-gray-400">Collect, clean, and preprocess data for training</p>
//                             </div>
//                         </div>

//                         <div className="w-1/2 flex ml-10 justify-center">
//                             <div className="relative">
//                             <div className="w-12 h-12 rounded-full bg-blue-500 flex items-center justify-center">
//                                 <span className="text-white font-bold">1</span>
//                             </div>
//                             {/* Connecting line to next step */}
//                             <div className="absolute top-1/2 left-full w-24 h-1 bg-blue-400"></div>
//                             </div>
//                         </div>
//                         </div>
//                     </div>
//           </motion.div>
//           {/* Step 2: Model Training */}
//           <motion.div
//                 initial={{ opacity: 0, scale: 0.8 }}
//                 whileInView={{ opacity: 1, scale: 1 }}
//                 transition={{ duration: 0.5, delay: 0.1 }}
//               >
//                 <div className="relative mb-5">
//                     <div className="flex items-center">
//                     <div className="w-1/2 flex justify-center">
//                         <div className="relative">
//                         {/* Connecting line from previous step */}
//                         <div className="absolute top-1/2 right-full w-24 h-1 bg-blue-500"></div>
//                         <div className="w-12 h-12 rounded-full bg-blue-500 flex items-center justify-center">
//                             <span className="text-white font-bold">2</span>
//                         </div>
//                         </div>
//                     </div>

//                     <div className="w-1/2 pl-8">
//                         <div className="bg rounded-lg shadow-lg p-6 border-l-4 border-blue-500">
//                         <h3 className="text-xl font-semibold text-gray-200 mb-2">Model Training</h3>
//                         <p className="text-gray-400">Train machine learning models with prepared data</p>
//                         </div>
//                     </div>
//                     </div>
//                 </div>
//           </motion.div>
//           {/* Step 3: Model Testing */}
//           <motion.div
//                 initial={{ opacity: 0, scale: 0.8 }}
//                 whileInView={{ opacity: 1, scale: 1 }}
//                 transition={{ duration: 0.5, delay: 0.1 }}
//               >
//                 <div className="relative mb-5">
//                     <div className="flex items-center">
//                     <div className="w-1/2">
//                         <div className="bg rounded-lg shadow-lg p-6 border-l-4 border-blue-500">
//                         <h3 className="text-xl font-semibold text-gray-200 mb-2">Model Testing</h3>
//                         <p className="text-gray-400">Evaluate and validate model performance</p>
//                         </div>
//                     </div>

//                     <div className="w-1/2 flex justify-center">
//                         <div className="relative">
//                         <div className="w-12 h-12 rounded-full bg-blue-500 flex items-center justify-center">
//                             <span className="text-white font-bold">3</span>
//                         </div>
//                         {/* Connecting line to next step */}
//                         <div className="absolute top-1/2 left-full w-24 h-1 bg-blue-500"></div>
//                         </div>
//                     </div>
//                     </div>
//                 </div>
//           </motion.div>
//           {/* Step 4: Model Deployment */}
//           <motion.div
//                 initial={{ opacity: 0, scale: 0.8 }}
//                 whileInView={{ opacity: 1, scale: 1 }}
//                 transition={{ duration: 0.5, delay: 0.1 }}
//               >
//                 <div className="relative">
//                     <div className="flex items-center">
//                     <div className="w-1/2 flex justify-center">
//                         <div className="relative">
//                         {/* Connecting line from previous step */}
//                         <div className="absolute top-1/2 right-full w-24 h-1 bg-blue-500"></div>
//                         <div className="w-12 h-12 rounded-full bg-blue-500 flex items-center justify-center">
//                             <span className="text-white font-bold">4</span>
//                         </div>
//                         </div>
//                     </div>

//                     <div className="w-1/2 pl-8">
//                         <div className="bg rounded-lg shadow-lg p-6 border-l-4 border-blue-500">
//                         <h3 className="text-xl font-semibold text-gray-200 mb-2">Model Deployment</h3>
//                         <p className="text-gray-400">Deploy trained model to production environment</p>
//                         </div>
//                     </div>
//                     </div>
//                 </div>
//           </motion.div>
//           {/* Arrows on the main pipeline line */}
//           {/* <div className="absolute left-1/4 top-1/2 -translate-y-1/2">
//             <div className="w-0 h-0 border-t-8 border-b-8 border-l-8 border-t-transparent border-b-transparent border-l-blue-500"></div>
//           </div> */}
//           {/* <div className="absolute left-3/4 top-1/2 -translate-y-1/2">
//             <div className="w-0 h-0 border-t-8 border-b-8 border-l-8 border-t-transparent border-b-transparent border-l-blue-500"></div>
//           </div> */}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default MachineLearningPipeline;

// Improved Machine Learning Pipeline Component
const MachineLearningPipeline = () => {
  const steps = [
    { number: 1, title: "Data Preparation" },
    { number: 2, title: "Model Training" },
    { number: 3, title: "Model Testing" },
    { number: 4, title: "Model Deployment" },
  ];

  return (
    <div className="p-8 flex flex-col items-center justify-center rounded-2xl">
      {/* <h1 className="text-3xl font-bold text-gray-800 mb-12">Machine Learning Pipeline</h1> */}

      <div className="w-full max-w-4xl">
        <div className="relative">
          {/* Main timeline line */}
          <div className="absolute left-0 right-0 top-1/2 h-1 bg-blue-200 -translate-y-1/2"></div>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="relative flex flex-col sm:flex-row justify-between">
              {steps.map((step, index) => (
                <div key={step.number} className="flex flex-col items-center ">
                  {/* Step circle */}
                  <div className="relative">
                    <div className="w-16 h-16 rounded-full bg-blue-500 border-4 border-white shadow-lg flex items-center justify-center z-10">
                      <span className="text-white font-bold text-lg">
                        {step.number}
                      </span>
                    </div>

                    {/* Connecting line (except for first) */}
                    {/* {index > 0 && (
                      <div className="absolute top-1/2 -left-1/2 w-full h-1 bg-blue-800 -translate-y-1/2"></div>
                    )} */}
                  </div>

                  {/* Step title */}
                  <div className="bg border mt-6 px-4 py-3 rounded-lg shadow-sm min-w-[140px] text-center">
                    <h3 className="font-semibold text-gray-200">
                      {step.title}
                    </h3>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Progress line */}
          <div
            className="absolute left-0 top-1/2 h-1 bg-blue-500 -translate-y-1/2 animate-pulse"
            style={{ width: "100%" }}
          ></div>
        </div>

        {/* Description area */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <div className="bg-blue-50 p-6 rounded-xl border border-blue-100 shadow-[4px_4px_0px_0px_#aaa] hover:-translate-y-2 transition duration-300">
              <h4 className="font-bold text-blue-700 mb-2">Input Phase</h4>
              <p className="text-gray-700 text-sm">
                Data collection, cleaning, and preprocessing to prepare for
                model training
              </p>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <div className="bg-green-50 p-6 rounded-xl border border-green-100 shadow-[4px_4px_0px_0px_#aaa] hover:-translate-y-2 transition duration-300">
              <h4 className="font-bold text-green-700 mb-2">Output Phase</h4>
              <p className="text-gray-700 text-sm">
                Testing, validation, and deployment of trained models to
                production
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default MachineLearningPipeline;
