
const writeLog = (level, event, details = {}) => {
  const logEntry = {
    timestamp: new Date().toISOString(),
    level,
    event,
    ...details
  };

  const output = JSON.stringify(logEntry);

  if (level === "ERROR") {
    console.error(output);
  } else {
    console.log(output);
  }
};

const logger = {
  info: (event, details) =>
    writeLog("INFO", event, details),

  warn: (event, details) =>
    writeLog("WARN", event, details),

  error: (event, details) =>
    writeLog("ERROR", event, details)
};

export default logger;
