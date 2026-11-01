{
  description = "diffie_hellman workshop deck development environment";

  inputs = {
    nixpkgs.url = "github:NixOS/nixpkgs/nixos-unstable";
    flake-utils.url = "github:numtide/flake-utils";
  };

  outputs =
    {
      self,
      nixpkgs,
      flake-utils,
    }:
    flake-utils.lib.eachDefaultSystem (
      system:
      let
        pkgs = import nixpkgs { inherit system; };
      in
      {
        devShells.default = pkgs.mkShell {
          packages = [
            pkgs.go-task
            pkgs.nodejs_24
            pkgs.pnpm
            pkgs.biome
            pkgs.typescript-language-server
          ];

          shellHook = ''
            echo "diffie_hellman environment"
            echo "  task dev     # dev server"
            echo "  task build   # static build into dist/"
            echo "  task check   # fast quality checks"
            echo "  task test    # full tests (includes check)"
            echo "  task unused  # unused exports and files (knip)"
          '';
        };

        formatter = pkgs.nixfmt-tree;
      }
    );
}
