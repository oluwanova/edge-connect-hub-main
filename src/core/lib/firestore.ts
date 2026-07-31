import {
    Firestore,
    CollectionReference,
    DocumentReference,
    DocumentData,
    Query,
    QuerySnapshot,
    DocumentSnapshot,
    collection,
    doc,
    getDocs,
    getDoc,
    setDoc,
    updateDoc,
    deleteDoc,
    addDoc,
    writeBatch,
    runTransaction,
    serverTimestamp,
    increment,
    arrayUnion,
    arrayRemove,
    Timestamp,
    WhereFilterOp,
    OrderByDirection,
    limit,
    query,
    where,
    orderBy
} from 'firebase/firestore';
import { db } from '@/core/config/firebase';

// ============================================================
// TYPE CONVERTER
// ============================================================

/**
 * Create a Firestore data converter for type safety
 */
export const createConverter = <T>() => ({
    toFirestore: (data: T): DocumentData => {
        // Convert dates to timestamps
        const converted: DocumentData = {};

        Object.entries(data as any).forEach(([key, value]) => {
            if (value instanceof Date) {
                converted[key] = Timestamp.fromDate(value);
            } else if (value && typeof value === 'object' && !Array.isArray(value)) {
                // Recursively convert nested objects
                converted[key] = createConverter<any>().toFirestore(value);
            } else {
                converted[key] = value;
            }
        });

        return converted;
    },
    fromFirestore: (snapshot: DocumentSnapshot): T => {
        const data = snapshot.data();
        if (!data) return {} as T;

        // Convert timestamps to dates
        const converted: DocumentData = {};

        Object.entries(data).forEach(([key, value]) => {
            if (value instanceof Timestamp) {
                converted[key] = value.toDate();
            } else if (value && typeof value === 'object' && !Array.isArray(value)) {
                // Recursively convert nested objects
                converted[key] = createConverter<any>().fromFirestore({ data: () => value } as DocumentSnapshot);
            } else {
                converted[key] = value;
            }
        });

        return converted as T;
    }
});

// ============================================================
// COLLECTION HELPERS
// ============================================================

/**
 * Get typed collection reference
 */
export const getCollection = <T = DocumentData>(collectionPath: string): CollectionReference<T> => {
    return collection(db, collectionPath).withConverter(createConverter<T>());
};

/**
 * Get typed document reference
 */
export const getDocument = <T = DocumentData>(collectionPath: string, docId: string): DocumentReference<T> => {
    return doc(db, collectionPath, docId).withConverter(createConverter<T>());
};

// ============================================================
// QUERY BUILDERS
// ============================================================

export interface QueryOptions {
    where?: [string, WhereFilterOp, any][];
    orderBy?: [string, OrderByDirection?][];
    limit?: number;
}

/**
 * Build a typed query with options
 */
export const buildQuery = <T = DocumentData>(
    collectionPath: string,
    options: QueryOptions = {}
): Query<T> => {
    let q: Query = getCollection<T>(collectionPath);

    // Apply where clauses
    if (options.where) {
        options.where.forEach(([field, op, value]) => {
            q = query(q, where(field, op, value));
        });
    }

    // Apply orderBy
    if (options.orderBy) {
        options.orderBy.forEach(([field, direction = 'asc']) => {
            q = query(q, orderBy(field, direction));
        });
    }

    // Apply limit
    if (options.limit) {
        q = query(q, limit(options.limit));
    }

    return q;
};

// ============================================================
// CRUD OPERATIONS
// ============================================================

/**
 * Create a document with auto-generated ID
 */
export const createDocument = async <T extends DocumentData>(
    collectionPath: string,
    data: T
): Promise<string> => {
    try {
        const colRef = getCollection<T>(collectionPath);
        const docRef = await addDoc(colRef, {
            ...data,
            created_at: serverTimestamp(),
            updated_at: serverTimestamp()
        } as any);
        return docRef.id;
    } catch (error) {
        console.error(`Error creating document in ${collectionPath}:`, error);
        throw error;
    }
};

/**
 * Create a document with specific ID
 */
export const setDocument = async <T extends DocumentData>(
    collectionPath: string,
    docId: string,
    data: T
): Promise<void> => {
    try {
        const docRef = getDocument<T>(collectionPath, docId);
        await setDoc(docRef, {
            ...data,
            created_at: serverTimestamp(),
            updated_at: serverTimestamp()
        } as any);
    } catch (error) {
        console.error(`Error setting document ${docId} in ${collectionPath}:`, error);
        throw error;
    }
};

/**
 * Get a document by ID
 */
export const getDocumentById = async <T = DocumentData>(
    collectionPath: string,
    docId: string
): Promise<(T & { id: string }) | null> => {
    try {
        const docRef = getDocument<T>(collectionPath, docId);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
            return { id: docSnap.id, ...docSnap.data() } as T & { id: string };
        }
        return null;
    } catch (error) {
        console.error(`Error getting document ${docId} from ${collectionPath}:`, error);
        throw error;
    }
};

/**
 * Update a document
 */
export const updateDocument = async <T extends DocumentData>(
    collectionPath: string,
    docId: string,
    data: Partial<T>
): Promise<void> => {
    try {
        const docRef = getDocument(collectionPath, docId);
        await updateDoc(docRef, {
            ...data,
            updated_at: serverTimestamp()
        } as any);
    } catch (error) {
        console.error(`Error updating document ${docId} in ${collectionPath}:`, error);
        throw error;
    }
};

/**
 * Delete a document
 */
export const deleteDocument = async (
    collectionPath: string,
    docId: string
): Promise<void> => {
    try {
        const docRef = getDocument(collectionPath, docId);
        await deleteDoc(docRef);
    } catch (error) {
        console.error(`Error deleting document ${docId} from ${collectionPath}:`, error);
        throw error;
    }
};

/**
 * Query documents
 */
export const queryDocuments = async <T = DocumentData>(
    collectionPath: string,
    options: QueryOptions = {}
): Promise<(T & { id: string })[]> => {
    try {
        const q = buildQuery<T>(collectionPath, options);
        const querySnap = await getDocs(q);

        return querySnap.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        })) as (T & { id: string })[];
    } catch (error) {
        console.error(`Error querying documents from ${collectionPath}:`, error);
        throw error;
    }
};

// ============================================================
// BATCH OPERATIONS
// ============================================================

export interface BatchOperation {
    type: 'set' | 'update' | 'delete';
    collectionPath: string;
    docId: string;
    data?: any;
}

/**
 * Execute multiple write operations in a single batch
 */
export const executeBatch = async (operations: BatchOperation[]): Promise<void> => {
    const batch = writeBatch(db);

    operations.forEach(op => {
        const docRef = getDocument(op.collectionPath, op.docId);

        switch (op.type) {
            case 'set':
                batch.set(docRef, {
                    ...op.data,
                    updated_at: serverTimestamp()
                });
                break;
            case 'update':
                batch.update(docRef, {
                    ...op.data,
                    updated_at: serverTimestamp()
                });
                break;
            case 'delete':
                batch.delete(docRef);
                break;
        }
    });

    await batch.commit();
};

// ============================================================
// TRANSACTIONS
// ============================================================

/**
 * Execute operations in a transaction
 */
export const executeTransaction = async <T>(
    updateFunction: (transaction: any) => Promise<T>
): Promise<T> => {
    try {
        return await runTransaction(db, async (transaction) => {
            return await updateFunction(transaction);
        });
    } catch (error) {
        console.error('Error executing transaction:', error);
        throw error;
    }
};

// ============================================================
// UTILITY FUNCTIONS
// ============================================================

/**
 * Increment a numeric field
 */
export const incrementField = (value: number = 1) => increment(value);

/**
 * Add item to array field
 */
export const addToArray = <T>(item: T) => arrayUnion(item);

/**
 * Remove item from array field
 */
export const removeFromArray = <T>(item: T) => arrayRemove(item);

/**
 * Get current server timestamp
 */
export const getServerTimestamp = () => serverTimestamp();

/**
 * Convert Date to Firestore Timestamp
 */
export const dateToTimestamp = (date: Date): Timestamp => {
    return Timestamp.fromDate(date);
};

/**
 * Convert Firestore Timestamp to Date
 */
export const timestampToDate = (timestamp: Timestamp): Date => {
    return timestamp.toDate();
};

/**
 * Check if a document exists
 */
export const documentExists = async (
    collectionPath: string,
    docId: string
): Promise<boolean> => {
    try {
        const docRef = getDocument(collectionPath, docId);
        const docSnap = await getDoc(docRef);
        return docSnap.exists();
    } catch {
        return false;
    }
};

/**
 * Get document count in collection
 */
export const getDocumentCount = async (
    collectionPath: string,
    whereClause?: [string, WhereFilterOp, any]
): Promise<number> => {
    try {
        let q: Query = collection(db, collectionPath);

        if (whereClause) {
            q = query(q, where(whereClause[0], whereClause[1], whereClause[2]));
        }

        const snapshot = await getDocs(q);
        return snapshot.size;
    } catch (error) {
        console.error(`Error getting document count from ${collectionPath}:`, error);
        return 0;
    }
};