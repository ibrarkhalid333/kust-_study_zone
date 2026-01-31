import mysql from "mysql2";
import { dbConfig } from "../config/dbConfig.js";

const pool = mysql.createPool(dbConfig);

export const createTable = (schema) => {
  return new Promise((resolve, reject) => {
    pool.query(schema, (err, results) => {
      if (err) {
        reject(err);
      } else {
        resolve(results);
      }
    });
  });
};

export const checkRecordExists = (tableName, column, value) => {
  return new Promise((resolve, reject) => {
    const query = `SELECT * FROM ${tableName} WHERE ${column} = ?`;

    pool.query(query, [value], (err, results) => {
      if (err) {
        reject(err);
      } else {
        resolve(results.length ? results[0] : null);
      }
    });
  });
};

export const getRecord = (tableName, column, value) => {
  return new Promise((resolve, reject) => {
    const query = `SELECT * FROM ${tableName} WHERE ${column} = ?`;

    pool.query(query, [value], (err, results) => {
      if (err) {
        reject(err);
      } else {
        resolve(results.length ? results : null);
      }
    });
  });
};

export const insertRecord = (tableName, record) => {
  return new Promise((resolve, reject) => {
    const query = `INSERT INTO ${tableName} SET ?`;

    pool.query(query, [record], (err, results) => {
      if (err) {
        reject(err);
      } else {
        resolve(results);
      }
    });
  });
};

export const updateRecord = (tableName, updates, whereConditions) => {
  return new Promise((resolve, reject) => {
    // Build SET clause for updates
    const setClause = Object.keys(updates)
      .map((key) => `${key} = ?`)
      .join(", ");

    // Build WHERE clause for conditions
    const whereClause = Object.keys(whereConditions)
      .map((key) => `${key} = ?`)
      .join(" AND ");

    // Combine all values (updates first, then conditions)
    const values = [
      ...Object.values(updates),
      ...Object.values(whereConditions),
    ];

    const query = `UPDATE ${tableName} SET ${setClause} WHERE ${whereClause}`;

    pool.query(query, values, (err, results) => {
      if (err) {
        reject(err);
      } else {
        resolve(results);
      }
    });
  });
};
