#include <bits/stdc++.h>
using namespace std;

const double EPS = 1e-9;

class SimplexTable {
private:
    vector<vector<double>> table;
    vector<double> rhs;
    vector<int> basis;
    vector<string> names;

public:
    SimplexTable(
        const vector<vector<double>>& A,
        const vector<double>& B,
        const vector<int>& initialBasis,
        const vector<string>& variableNames
    ) : table(A), rhs(B), basis(initialBasis), names(variableNames) {}

    int rows() const {
        return (int)table.size();
    }

    int cols() const {
        return (int)table[0].size();
    }

    // Calculate Cj - Zj values for the current basis.
    vector<double> reducedCosts(const vector<double>& objective) const {
        vector<double> zj(cols(), 0.0);

        for (int i = 0; i < rows(); ++i) {
            double cb = objective[basis[i]];

            for (int j = 0; j < cols(); ++j) {
                zj[j] += cb * table[i][j];
            }
        }

        vector<double> result(cols());

        for (int j = 0; j < cols(); ++j) {
            result[j] = objective[j] - zj[j];
        }

        return result;
    }

    double objectiveValue(const vector<double>& objective) const {
        double value = 0.0;

        for (int i = 0; i < rows(); ++i) {
            value += objective[basis[i]] * rhs[i];
        }

        return value;
    }

    void printTableau(
        int iteration,
        const vector<double>& objective,
        const string& phaseName
    ) const {
        vector<double> rc = reducedCosts(objective);

        cout << "\n============================================================\n";
        cout << phaseName << " - ITERATION " << iteration << '\n';
        cout << "============================================================\n";

        cout << setw(8) << "Cb"
             << setw(8) << "BV";

        for (const string& variable : names) {
            cout << setw(10) << variable;
        }

        cout << setw(12) << "RHS\n";

        cout << string(16 + cols() * 10 + 12, '-') << '\n';

        for (int i = 0; i < rows(); ++i) {
            cout << setw(8)
                 << fixed << setprecision(3)
                 << objective[basis[i]];

            cout << setw(8) << names[basis[i]];

            for (int j = 0; j < cols(); ++j) {
                cout << setw(10)
                     << fixed << setprecision(3)
                     << table[i][j];
            }

            cout << setw(12)
                 << fixed << setprecision(3)
                 << rhs[i] << '\n';
        }

        cout << string(16 + cols() * 10 + 12, '-') << '\n';

        cout << setw(16) << "Cj-Zj";

        for (double value : rc) {
            cout << setw(10)
                 << fixed << setprecision(3)
                 << value;
        }

        cout << setw(12)
             << fixed << setprecision(3)
             << objectiveValue(objective) << '\n';
    }

    // Select entering variable.
    // Maximization -> largest positive Cj-Zj.
    // Minimization -> most negative Cj-Zj.
    int chooseEntering(
        const vector<double>& objective,
        bool maximize
    ) const {
        vector<double> rc = reducedCosts(objective);

        int entering = -1;
        double best = maximize ? EPS : -EPS;

        for (int j = 0; j < cols(); ++j) {
            if (maximize && rc[j] > best) {
                best = rc[j];
                entering = j;
            }

            if (!maximize && rc[j] < best) {
                best = rc[j];
                entering = j;
            }
        }

        return entering;
    }

    // Minimum positive ratio test.
    int chooseLeaving(int entering) const {
        int leaving = -1;
        double minimumRatio = numeric_limits<double>::infinity();

        for (int i = 0; i < rows(); ++i) {
            if (table[i][entering] > EPS) {
                double ratio = rhs[i] / table[i][entering];

                cout << "Ratio for "
                     << names[basis[i]]
                     << " = "
                     << fixed << setprecision(3)
                     << ratio << '\n';

                if (ratio < minimumRatio - EPS) {
                    minimumRatio = ratio;
                    leaving = i;
                }
            }
        }

        return leaving;
    }

    void pivot(int pivotRow, int pivotColumn) {
        double pivotElement = table[pivotRow][pivotColumn];

        cout << "Pivot element = "
             << fixed << setprecision(3)
             << pivotElement << '\n';

        // Normalize the pivot row.
        for (int j = 0; j < cols(); ++j) {
            table[pivotRow][j] /= pivotElement;
        }

        rhs[pivotRow] /= pivotElement;

        // Make other elements in the pivot column zero.
        for (int i = 0; i < rows(); ++i) {
            if (i == pivotRow) continue;

            double factor = table[i][pivotColumn];

            for (int j = 0; j < cols(); ++j) {
                table[i][j] -= factor * table[pivotRow][j];
            }

            rhs[i] -= factor * rhs[pivotRow];
        }

        basis[pivotRow] = pivotColumn;
    }

    bool simplex(
        const vector<double>& objective,
        bool maximize,
        const string& phaseName
    ) {
        int iteration = 0;

        while (true) {
            printTableau(iteration, objective, phaseName);

            int entering = chooseEntering(objective, maximize);

            if (entering == -1) {
                cout << "Optimality check: SATISFIED.\n";
                return true;
            }

            cout << "Optimality check: NOT SATISFIED.\n";

            cout << "Entering variable = "
                 << names[entering] << '\n';

            int leaving = chooseLeaving(entering);

            if (leaving == -1) {
                cout << "UNBOUNDED SOLUTION.\n";
                return false;
            }

            cout << "Leaving variable = "
                 << names[basis[leaving]] << '\n';

            pivot(leaving, entering);
            ++iteration;
        }
    }

    vector<double> getSolution() const {
        vector<double> solution(cols(), 0.0);

        for (int i = 0; i < rows(); ++i) {
            solution[basis[i]] = rhs[i];
        }

        return solution;
    }

    // Remove artificial-variable columns before Phase II.
    void removeArtificialColumns(const vector<int>& removeColumns) {
        vector<int> keep;

        for (int j = 0; j < cols(); ++j) {
            bool shouldRemove = false;

            for (int column : removeColumns) {
                if (j == column) {
                    shouldRemove = true;
                    break;
                }
            }

            if (!shouldRemove) {
                keep.push_back(j);
            }
        }

        vector<vector<double>> newTable(
            rows(),
            vector<double>(keep.size())
        );

        for (int i = 0; i < rows(); ++i) {
            for (int j = 0; j < (int)keep.size(); ++j) {
                newTable[i][j] = table[i][keep[j]];
            }
        }

        vector<string> newNames;

        for (int column : keep) {
            newNames.push_back(names[column]);
        }

        vector<int> newBasis(rows(), -1);

        for (int i = 0; i < rows(); ++i) {
            for (int j = 0; j < (int)keep.size(); ++j) {
                if (keep[j] == basis[i]) {
                    newBasis[i] = j;
                    break;
                }
            }

            // If an artificial variable is still basic at zero,
            // replace it with a suitable non-basic column.
            if (newBasis[i] == -1 && fabs(rhs[i]) <= EPS) {
                for (int j = 0; j < (int)keep.size(); ++j) {
                    if (fabs(newTable[i][j]) > EPS) {

                        bool alreadyBasic = false;

                        for (int r = 0; r < rows(); ++r) {
                            if (r != i && newBasis[r] == j) {
                                alreadyBasic = true;
                            }
                        }

                        if (!alreadyBasic) {
                            double pivotValue = newTable[i][j];

                            for (int k = 0; k < (int)keep.size(); ++k) {
                                newTable[i][k] /= pivotValue;
                            }

                            rhs[i] /= pivotValue;

                            for (int r = 0; r < rows(); ++r) {
                                if (r == i) continue;

                                double factor = newTable[r][j];

                                for (int k = 0; k < (int)keep.size(); ++k) {
                                    newTable[r][k] -=
                                        factor * newTable[i][k];
                                }

                                rhs[r] -= factor * rhs[i];
                            }

                            newBasis[i] = j;
                            break;
                        }
                    }
                }
            }
        }

        table = newTable;
        names = newNames;
        basis = newBasis;
    }
};

int main() {
    cout << "TWO-PHASE METHOD - QUESTION 5\n";

    /*
        Original constraints:

        x1 + x2 >= 3
        2x1 - x2 <= 0

        Standard form:

        x1 + x2 - s1 + A1 = 3
        2x1 - x2 + s2 = 0
    */

    vector<double> phaseOneObjective = {
        0, 0, 0, 0, 1
    };

    vector<double> phaseTwoObjective = {
        4, 2, 0, 0, 0
    };

    vector<vector<double>> coefficients = {
        {1,  1, -1, 0, 1},
        {2, -1,  0, 1, 0}
    };

    vector<double> rhs = {3, 0};

    vector<string> names = {
        "x1", "x2", "s1", "s2", "A1"
    };

    // A1 and s2 form the initial basic variables.
    vector<int> initialBasis = {4, 3};

    SimplexTable table(
        coefficients,
        rhs,
        initialBasis,
        names
    );

    // -------------------- PHASE I --------------------
    cout << "\n#################### PHASE I ####################\n";

    if (!table.simplex(
            phaseOneObjective,
            false,
            "PHASE I"
        )) {
        return 0;
    }

    double W = table.objectiveValue(phaseOneObjective);

    cout << "Phase I minimum W = "
         << fixed << setprecision(6)
         << W << '\n';

    if (W > EPS) {
        cout << "NO FEASIBLE SOLUTION.\n";
        return 0;
    }

    cout << "Phase I achieved W = 0. Feasible solution exists.\n";

    // Remove A1 before starting Phase II.
    table.removeArtificialColumns({4});

    // -------------------- PHASE II --------------------
    cout << "\n#################### PHASE II ####################\n";

    if (!table.simplex(
            phaseTwoObjective,
            false,
            "PHASE II"
        )) {
        return 0;
    }

    vector<double> solution = table.getSolution();

    cout << "\n================ FINAL SOLUTION ================\n";

    cout << "x1 = "
         << fixed << setprecision(6)
         << solution[0] << '\n';

    cout << "x2 = "
         << fixed << setprecision(6)
         << solution[1] << '\n';

    cout << "Minimum Risk = "
         << fixed << setprecision(6)
         << table.objectiveValue(phaseTwoObjective)
         << '\n';

    cout << "\n================ VERIFICATION ================\n";

    cout << "x1 + x2 = "
         << solution[0] + solution[1]
         << " >= 3\n";

    cout << "2x1 - x2 = "
         << 2 * solution[0] - solution[1]
         << " <= 0\n";

    return 0;
}
